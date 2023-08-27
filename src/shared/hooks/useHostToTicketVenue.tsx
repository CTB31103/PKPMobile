import { ITicketVenue, IVenue, VenueKind } from "../interfaces";
import { useCreateTicketLocation } from "./useCreateTicketLocation";
import { useEffect, useState } from "react";
import { isEmpty, stringify } from "../utils";
import { useLog } from "./useLog";
import { useLoadSuccess } from "./useLoadSuccess";
import { useSuccess } from "./useSuccess";
import { useEvent } from "../../providers";

type UseHostToTicketVenueProps = {
  venue?: IVenue | null;
  receiveNewId: (venueId: string) => void;
};

const initialError = {
  minPrice: false,
  maxPrice: false,
  server: "",
};

export const useHostToTicketVenue = ({
  venue,
  receiveNewId,
}: UseHostToTicketVenueProps) => {
  const Log = useLog(false);
  const { event } = useEvent();
  const isTicketVenue = venue?.venueKind === VenueKind.TicketVenu;
  const {
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    submitWithProps,
    loading: createLoading,
    success: createSuccess,
    error: createTicketError,
  } = useCreateTicketLocation({
    receiveNewId,
  });

  const [loading, success, clear, load, successCall] = useLoadSuccess();
  const [error, setError] = useState(initialError);

  useSuccess(createSuccess, () => {
    if (!createSuccess) return;

    Log(`Succcess Host to Venue Called`);

    successCall();
  });

  useEffect(() => {
    init();
  }, [venue?.venueId]);

  useEffect(() => {
    if (createTicketError.minPrice)
      setError((prev) => ({ ...prev, minPrice: true }));
    if (createTicketError.maxPrice)
      setError((prev) => ({ ...prev, maxPrice: true }));
    if (createTicketError.server)
      setError((prev) => ({ ...prev, server: createTicketError.server }));
  }, [stringify(createTicketError)]);

  const init = () => {
    clear();

    if (isTicketVenue) {
      setMinPrice((venue as ITicketVenue).minPrice);
      setMaxPrice((venue as ITicketVenue).maxPrice);
      return;
    }

    reset();
  };

  /**
   * Submit the state to either turn a host venue into a new ticket venue
   * or
   * update a ticket venues min max price if not attatched to an event
   * if attatched to an event then create a new ticket venue with min max price
   */
  const submit = () => {
    clear();

    if (!venue) return;
    if (!event) return;

    load();

    if (!isTicketVenue) {
      Log(`Host -> Ticket Venue`);
      submitWithProps({
        from: venue.venueId,
        name: venue.name,
        address: venue.address,
        minPrice,
        maxPrice,
      });
      return;
    }

    let ticketVenue = venue as ITicketVenue;

    if (
      !isEmpty(event.draftId) &&
      !isEmpty(ticketVenue.eventId) &&
      ticketVenue.eventId !== event.draftId
    ) {
      Log(`Ticket -> new Ticket Venue`);
      Log(`Is Empty ${event.draftId}: ${isEmpty(event.draftId)} `);
      Log(
        `Ticket Id ${ticketVenue.eventId}: ${
          ticketVenue.eventId !== event.draftId
        } `
      );
      submitWithProps({
        name: venue.name,
        address: venue.address,
        minPrice,
        maxPrice,
      });
      return;
    }

    if (
      minPrice !== ticketVenue.minPrice ||
      maxPrice !== ticketVenue.maxPrice
    ) {
      Log(`Ticket -> Updated Ticket Venue`);
      submitWithProps({
        venueId: ticketVenue.venueId,
        name: venue.name,
        address: venue.address,
        minPrice,
        maxPrice,
      });
      return;
    }

    Log(`No Update Required`);
    successCall();

    receiveNewId(venue.venueId);
  };

  const reset = () => {
    setMinPrice(0);
    setMaxPrice(0);
  };

  return {
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    submit,
    loading,
    success,
    error,
  };
};
