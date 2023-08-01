import {Pressable, Text, View} from 'react-native';
import {IVenue} from '../../interfaces';
import {STYLES} from '../../Styles';
import {toFullAddress} from '../../shared/utils/AddressUtils';
import {MyIcon} from '../Icons';
import {colorFormatter} from '../../utils';

type VenueCardProps = {
  venue: IVenue;
  onPress?: () => void;
  active?: boolean;
};

export const VenueCard = ({venue, onPress, active}: VenueCardProps) => {
  const color = (press: boolean) => (press || active ? 'primary' : 'secondary');
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        STYLES.border,
        STYLES.width100,
        STYLES.mv10,
        STYLES.bgWhite,
        STYLES.rad10,
        STYLES.flexRow,
        pressed || active ? STYLES.shadow1 : undefined,
        {borderColor: colorFormatter(color(pressed))},
      ]}>
      {({pressed}) => (
        <>
          <View style={[{width: 150, height: 150}]}>
            <MyIcon
              name="city"
              color={colorFormatter(color(pressed))}
              size={STYLES.fs5.fontSize * 2}
            />
          </View>
          <View style={[STYLES.flexCol, STYLES.center, {flex: 1}]}>
            <Text
              style={[
                STYLES.fs2,
                STYLES.bold,
                {color: colorFormatter(color(pressed))},
              ]}>
              {venue.name}
            </Text>
            <Text
              style={[
                STYLES.fs1,
                STYLES.textCenter,
                {color: colorFormatter(color(pressed))},
              ]}>
              {toFullAddress(venue.address)}
            </Text>
          </View>
        </>
      )}
    </Pressable>
  );
};
