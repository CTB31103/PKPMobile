import {useEffect, useState} from 'react';
import {
  useSelect,
  useLog,
  useDebounce,
  useSocketCall,
  useLoadSuccess,
} from '../hooks';
import {ALL_TICKET_TYPES, IEvent, TicketType} from '../interfaces';
import {capitalizeWords, isEmpty} from '../utils';

import {useEvent, useUser} from '../../providers';

const initialError = {
  title: false,
  desc: false,
  instructions: false,
  quantity: false,
  price: false,

  type: false,
  dates: false,

  user: false,
  event: false,
  server: '',
};

export const useCreateEventTicket = () => {
  const Log = useLog(true);
  const {event, eventChange, setEvent} = useEvent();
  const {user} = useUser();
  const allDates = event?.dates ?? [];
  const allTicketTypes = ALL_TICKET_TYPES;

  const setSocket = useSocketCall();

  const [title, setTitle] = useState('');
  const [type, setType] = useState(TicketType.General);
  const [desc, setDesc] = useState('');
  const [instructions, setInstructions] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [isPrivate, setIsPrivate] = useState(false);
  const [grouped, setGrouped] = useState(false);

  const [loading, success, clear, load, successCall] = useLoadSuccess();
  const [error, setError] = useState(initialError);

  const [_allDateIds, selectedDateIds, selectDate] = useSelect<string>({
    from: event?.dates.map(date => date.dateId) ?? [],
    selected: [],
  });

  useEffect(() => {
    init();
  }, [eventChange]);

  useEffect(() => {
    generateTitle();
    if (isInitDesc()) setDesc(initDesc());
  }, [type]);

  useDebounce(
    () => {
      generateTitle(true);
    },
    [title],
    1000,
  );

  const init = () => {
    if (!event) return;

    if (desc.length === 0) setDesc(initDesc());

    if (instructions.length === 0)
      setInstructions(`Redeem Ticket At Front Door.`);
  };

  const generateTitle = (skipTitleLength: boolean = false) => {
    if (title.length === 0 && !skipTitleLength)
      return setTitle(`${capitalizeWords(type)} Ticket`);

    const hasTicketEnding = title.trim().endsWith(`Ticket`);
    let newTitle = title.trim();

    if (hasTicketEnding) {
      newTitle = title.substring(0, title.length - `Ticket`.length).trim();
    }

    const isTicketType = (allTicketTypes as string[]).includes(newTitle);
    const typeIsNotNewTitle = type !== newTitle;
    const isOther = type === TicketType.OTHER;

    if (isTicketType && typeIsNotNewTitle && !isOther)
      return setTitle(`${capitalizeWords(type)} Ticket`);

    if (!skipTitleLength && typeIsNotNewTitle && !isOther)
      return setTitle(`${capitalizeWords(type)} Ticket`);

    if (!hasTicketEnding && title.length !== 0)
      return setTitle(newTitle.trim() + ` Ticket`);

    if (!isTicketType && !isOther) setType(TicketType.OTHER);
  };

  const initDesc = () => {
    if (!event) return ``;

    if (type === TicketType.OTHER || type === TicketType.General)
      return `General Admission to ${event.title}`;

    if (type === TicketType.VIP) return `VIP admission to ${event.title}`;

    return `Two for one special. Double admission to ${event.title}`;
  };

  const isInitDesc = () => {
    if (!event) return false;
    if (
      desc === `General Admission to ${event.title}` ||
      desc === `VIP admission to ${event.title}` ||
      desc === `Two for one special. Double admission to ${event.title}`
    )
      return true;

    return false;
  };

  const submit = () => {
    clear();
    setError(initialError);

    if (!isValid()) return;

    if (!event || !user) return;

    load();

    const socketSuccess = (draft: IEvent) => {
      setEvent(draft);
      successCall();
    };

    const socketFail = (err: string) => {
      clear();
    };

    const data = {
      userId: user.userId,
      draftId: event.draftId,
      title,
      desc,
      instructions,
      price,
      quantity,
      isPrivate,
      eventDates: selectedDateIds,
      groupDates: grouped,
    };

    setSocket('tickets:create', data, socketSuccess, socketFail);
  };

  const isValid = () => {
    if (isEmpty(title)) return invalid(prev => ({...prev, title: true}));
    if (isEmpty(desc)) return invalid(prev => ({...prev, desc: true}));
    if (isEmpty(instructions))
      return invalid(prev => ({...prev, instructions: true}));

    if (quantity <= 0) return invalid(prev => ({...prev, quantity: true}));
    if (price <= 0) return invalid(prev => ({...prev, price: true}));

    if (isEmpty(type)) return invalid(prev => ({...prev, type: true}));

    if (selectedDateIds.length <= 0)
      return invalid(prev => ({...prev, dates: true}));

    return true;
  };

  const invalid = (cb: (prev: typeof initialError) => typeof initialError) => {
    setError(cb);
    return false;
  };

  const generateError = (key: keyof typeof initialError) => {
    if (key === 'title') return 'Missing Ticket Title';
    if (key === 'desc') return 'Missing Ticket Description';
    if (key === 'instructions') return 'Missing Ticket Instructions';
    if (key === 'dates') return 'Missing Ticket Dates';
    if (key === 'type') return 'Missing Ticket Type';

    if (key === 'quantity') return 'Ticket quantity must be greater than 0';
    if (key === 'price') return 'Ticket price must be greater than 0';

    if (key === 'user') return 'Must be logged in to continue';
    if (key === 'event') return 'Internal Error';

    return '';
  };

  return {
    title,
    setTitle,
    allTicketTypes,
    type,
    setType,
    desc,
    setDesc,
    instructions,
    setInstructions,
    quantity,
    setQuantity,
    price,
    setPrice,
    isPrivate,
    setIsPrivate,
    grouped,
    setGrouped,

    allDates,
    selectedDateIds,
    selectDate,

    submit,
    loading,
    success,
    error,
    generateError,
  };
};
