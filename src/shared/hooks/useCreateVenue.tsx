import {useState} from 'react';
import {useSocketCall} from './useSocketCall';
import {UseAddressValue, useAddress} from './useAddress';
import {useUser} from '../../providers';
import {useArray} from './useArray';
import {ALL_AMMENITIES, IFloorPlan, VenueAmmenities} from '../interfaces';
import {isEmpty} from '../utils';

type UseCreateVenueProps = {
  venueId?: string;
};

export type UseCreateVenueValue = {
  name: string;
  setName: (val: string) => void;
  capacity: number;
  setCapacity: (val: number) => void;
  allAmmenities: VenueAmmenities[];
  ammenities: VenueAmmenities[];
  addAmmenity: (index: VenueAmmenities) => void;
  removeAmmenity: (index: number) => void;
  maxFloorPlans: number;
  floorPlans: IFloorPlan[];
  addFloorPlan: (i: number, plan: IFloorPlan) => void;
  removeFloorPlan: (i: number) => void;
  render: 1[];
  addRender: () => void;
  addressProps: UseAddressValue;
  submit: () => void;
  success: boolean;
  loading: boolean;
  error: UseCreateVenueError;
  generateError: (key: keyof UseCreateVenueError) => string;
};

type UseCreateVenueError = typeof initialError;

const initialError = {
  name: false,
  capacity: false,
  country: false,
  state: false,
  city: false,
  street: false,
  zip: false,
  floorLevels: '',

  user: false,
  socket: false,
  server: '',
};

export const useCreateVenue = (
  props?: UseCreateVenueProps,
): UseCreateVenueValue => {
  const {user, setUser} = useUser();
  const setSocket = useSocketCall();

  const [name, setName] = useState('Woods');
  const [capacity, setCapacity] = useState(100);
  const addressProps = useAddress();
  const [ammenities, ammenitySetters] = useArray<VenueAmmenities>([
    "Bottle Service's",
    "Liqour Service's",
  ]);
  const [floorPlans, floorPlanSetters] = useArray<IFloorPlan>([
    {barCount: 2, exitCount: 3, floorType: 'Second Floor', restroomCount: 1},
  ]);
  const [render, renderSetter] = useArray<1>([1]);

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);

  const maxFloorPlans = 4;
  const allAmmenities = ALL_AMMENITIES;

  const submit = () => {
    if (!user) return setError(prev => ({...prev, user: true}));
    if (!validate()) return;

    setLoading(true);
    setSuccess(false);

    const data = {
      userId: user.userId,
      venueId: props?.venueId,
      address: addressProps.address,
      name,
      ammenities,
      floorPlans,
    };

    const success = (user: any) => {
      setLoading(false);
      setSuccess(true);
      if (user) setUser(user);
    };
    const fail = (err: string) => {
      setLoading(false);
      setSuccess(false);
      console.log(`Fail Running`);
      console.log(`${err}`);
      console.log(``);
    };

    setSocket('venues:create:host', data, success, fail);
  };

  const validate = () => {
    const {country, state, city, street, zip} = addressProps;

    if (isEmpty(name)) {
      setError(prev => ({...prev, name: true}));
      return false;
    }
    if (capacity < 25) {
      setError(prev => ({...prev, capacity: true}));
      return false;
    }

    if (isEmpty(country)) {
      setError(prev => ({...prev, country: true}));
      return false;
    }

    if (isEmpty(state)) {
      setError(prev => ({...prev, state: true}));
      return false;
    }

    if (isEmpty(city)) {
      setError(prev => ({...prev, city: true}));
      return false;
    }

    if (isEmpty(street)) {
      setError(prev => ({...prev, street: true}));
      return false;
    }

    if (isEmpty(zip)) {
      setError(prev => ({...prev, zip: true}));
      return false;
    }

    let usingLevels: string[] = [];
    for (let plan of floorPlans) {
      if (usingLevels.includes(plan.floorType)) {
        setError(prev => ({
          ...prev,
          floorLevels: `${plan.floorType} is mentioned more than once...\nChange floor level or remove floor`,
        }));
        return false;
      }

      usingLevels.push(plan.floorType);
    }

    return true;
  };

  const addFloorPlan = (i: number, plan: IFloorPlan) => {
    const maxIndex = maxFloorPlans - 1;

    if (i > maxIndex) return;

    floorPlanSetters.setValidator((arr, val) =>
      arr.find(val2 => val2.floorType === val.floorType) ? false : true,
    );

    if (!floorPlans[i]) return floorPlanSetters.add(plan);

    floorPlanSetters.update(i, plan);
  };

  const removeFloorPlan = (i: number) => {
    const maxIndex = maxFloorPlans - 1;

    if (i > maxIndex) return;

    floorPlanSetters.remove(i);

    if (i > 0) renderSetter.remove(i);
  };

  const addRender = () => {
    let currentIndex = render.length - 1;
    if (!floorPlans[currentIndex]) return;

    if (render.length >= maxFloorPlans) return;

    renderSetter.add(1);
  };

  const generateError = (key: keyof UseCreateVenueError) => {
    if (key === 'name') return 'Missing Venue Name';
    if (key === 'country') return "Missing Location's Country";
    if (key === 'city') return "Missing Location's City";
    if (key === 'state') return "Missing Location's State";
    if (key === 'street') return "Missing Location's Street";
    if (key === 'zip') return "Missing Location's Zip";
    if (key === 'capacity') return 'Missing Venue Capacity';
    if (key === 'floorLevels')
      return 'At least one floor level must be completed';
    if (key === 'user') return 'Must be logged in to continue';

    return '';
  };

  return {
    name,
    setName,
    capacity,
    setCapacity,
    allAmmenities,
    ammenities,
    addAmmenity: ammenitySetters.add,
    removeAmmenity: ammenitySetters.remove,
    maxFloorPlans,

    floorPlans,
    addFloorPlan,
    removeFloorPlan,
    render,
    addRender,
    addressProps,
    submit,
    success,
    loading,
    error,
    generateError,
  };
};
