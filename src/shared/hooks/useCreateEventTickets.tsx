import { useCallback, useEffect, useState } from "react";
import {
  ALL_SELLING_TYPES,
  GUARDS,
  IEvent,
  ITicketVenue,
  IVenue,
  JoinableSetterKey,
  SellingType,
  VenueKind,
} from "../interfaces";
import {
  useSelectSingle,
  useSocketCall,
  useLoadSuccess,
  useServerArray,
  useCreateEventVenue,
  useHostToTicketVenue,
  useOpen,
  useLog,
  useSelect,
} from "../hooks";
import { stringify } from "../utils";

import { useEvent, useUser } from "../../providers";

const initialError = {
  minPrice: false,
  maxPrice: false,

  userVenues: false,

  server: "",
  event: false,
  user: false,
};

export const useCreateEventTickets = () => {
  const Log = useLog(true);
  const { event, eventChange, setEvent } = useEvent();
  const { user } = useUser();

  const setSellingTypeSocket = useSocketCall();
  const setTicketLocationSocket = useSocketCall();
  const allDates = event?.dates ?? [];
  const hasTickets = event ? event.tickets.length > 0 : false;
  const eventTickets = event ? event.tickets : [];
  const eventLocationIds = event?.purchaseLocations.accepted ?? [];

  const [allSellingTypes, sellingType, selectSellingType] = useSelectSingle({
    from: ALL_SELLING_TYPES.filter((type) =>
      hasTickets
        ? type !== SellingType.Seperate && type !== SellingType.Free
        : true
    ),
  });
  const [sellingLoad, sellingSuccess, clear, load, successCall] =
    useLoadSuccess();

  const [tickets] = useServerArray({
    dest: `tickets:get`,
    guard: GUARDS.purchaseTicket,
    data: {
      userId: hasTickets ? user?.userId : undefined,
      ticketIds: eventTickets,
    },

    errCb: (err) => {
      if (err === `Missing field: userId`) return;
      badCall((prev) => ({ ...prev, server: err }));
      Log(`Get Tickets Error: ${err}`);
    },
  });

  const {
    error: createEventVenueError,
    userVenues,
    selectedVenue,
    selectVenue,
    usersLoading,
  } = useCreateEventVenue();
  const [_allUserVenues, eventTicketLocations] = useSelect({
    from: userVenues,
    selected: userVenues.filter((venue) =>
      eventLocationIds.includes(venue.venueId)
    ),
  });

  const createdVenues = useCallback((venues: IVenue[], ignoreIds: string[]) => {
    // Separate host and ticket venues
    let ticketVenues = venues.filter(
      (venue) => venue.venueKind === VenueKind.TicketVenu
    );
    let hostVenues = venues.filter(
      (venue) => venue.venueKind === VenueKind.HostVenu
    );

    // Find list of ticket venues that are made from extensions
    let madeFromExtension = ticketVenues
      .filter((venue) => (venue as ITicketVenue).from !== undefined)
      .map((venue) => (venue as ITicketVenue).from);

    // Find and remove hosts that have extended ticket venues
    hostVenues = hostVenues.filter(
      (venue) => !madeFromExtension.includes(venue.venueId)
    );

    // Combine ticket venues and host venues and remove those in ignore array
    let allVenues: IVenue[] = [...ticketVenues, ...hostVenues].filter(
      (ven) => !ignoreIds.includes(ven.venueId)
    );

    return allVenues;
  }, [])(userVenues, eventLocationIds);

  const {
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    submit: httvSubmit,
    success: httvSuccess,
    loading: httvLoading,
    error: hostToTicketError,
  } = useHostToTicketVenue({
    venue: selectedVenue,
    receiveNewId: (venueId: string) => submitTicketLocation(venueId),
  });
  const { isOpen: accepting, close: unaccept, open: accept } = useOpen();
  const [
    locationLoading,
    locationSuccess,
    locationClear,
    locationLoad,
    locationSuccessCall,
  ] = useLoadSuccess();

  const [error, setError] = useState(initialError);

  useEffect(() => {
    init();
  }, [eventChange]);

  useEffect(() => {
    if (!httvSuccess && !httvLoading) locationClear();
  }, [httvSuccess, httvLoading]);

  useEffect(() => {
    if (createEventVenueError.userVenues)
      badCall((prev) => ({ ...prev, userVenues: true }));
  }, [stringify(createEventVenueError)]);

  useEffect(() => {
    if (hostToTicketError.minPrice)
      badCall((prev) => ({ ...prev, minPrice: true }));
    if (hostToTicketError.maxPrice)
      badCall((prev) => ({ ...prev, maxPrice: true }));
    if (hostToTicketError.server)
      badCall((prev) => ({ ...prev, server: hostToTicketError.server }));
  }, [stringify(hostToTicketError)]);

  const init = () => {
    // Log(`Selling Type: ${event?.sellingType}`);
    if (sellingType === event?.sellingType) return;

    if (!event) return;
    selectSellingType(event?.sellingType ?? SellingType.Free);
  };

  const submitSellingType = (type: SellingType) => {
    clear();
    setError(initialError);

    if (!event) return badCall((prev) => ({ ...prev, event: true }));
    if (!user) return badCall((prev) => ({ ...prev, user: true }));

    const localSuccess = (draft: IEvent) => {
      setEvent(draft);
      successCall();
    };

    const localFail = (err: string) => {
      clear();
    };

    let data = {
      userId: user.userId,
      draftId: event.draftId,
      sellingType: type,
    };

    load();

    setSellingTypeSocket(`event:create:selling`, data, localSuccess, localFail);
  };

  const submitTicketLocation = (venueId: string) => {
    setError(initialError);

    if (!event) return badCall((prev) => ({ ...prev, event: true }));
    if (!user) return badCall((prev) => ({ ...prev, user: true }));

    const socketSuccess = (draft: IEvent) => {
      setEvent(draft);
      locationSuccessCall();
    };

    const socketFail = (err: string) => {
      Log(`Err: ${err}`);
      locationClear();
    };

    let setterKey: JoinableSetterKey = "accepted";

    let data = {
      draftId: event.draftId,
      userId: user.userId,
      accepting,
      locationId: venueId,
      setterKey,
    };

    setTicketLocationSocket(
      `event:create:ticketLocation`,
      data,
      socketSuccess,
      socketFail
    );
  };

  const submitEventLocation = () => {
    setError(initialError);
    locationClear();
    locationLoad();
    httvSubmit();
  };

  const badCall = (cb: (prev: typeof initialError) => typeof initialError) => {
    setError(cb);
    return false;
  };

  const generateError = (key: keyof typeof initialError) => {
    if (key === "event") return "Must be editing an event";
    if (key === "user") return "Must be logged in";

    if (key === "maxPrice") return "Max Price cannot be negative";
    if (key === "minPrice") return "Min Price cannot be negative";

    return "";
  };

  return {
    allSellingTypes,
    sellingType,
    selectSellingType: submitSellingType,
    sellingLoad,
    sellingSuccess,

    allDates,
    tickets,

    eventTicketLocations,

    usersLoading,
    userVenues: createdVenues,
    selectedVenue,
    selectVenue,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    submitEventLocation,
    accepting,
    unaccept,
    accept,
    locationLoading,
    locationSuccess,
    generateError,
    error,
  };
};
