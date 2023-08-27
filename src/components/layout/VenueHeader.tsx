import {Text, View} from 'react-native';
import {STYLES} from '../../Styles';
import {toFullAddress} from '../../utils';
import {Separator} from '../separators';
import {IVenue} from '../../interfaces';
import {TapIcon} from '../Icons';

type VenueHeaderProps = {
  venue: IVenue;
  onClose?: () => void;
};

export const VenueHeader = ({venue, onClose}: VenueHeaderProps) => {
  return (
    <View style={[STYLES.center, STYLES.relative, STYLES.width100]}>
      {onClose ? (
        <View
          style={[
            STYLES.absolute,
            STYLES.fill,
            // STYLES.bgPrimary,
            {alignItems: 'flex-start', justifyContent: 'flex-start'},
          ]}>
          <TapIcon
            styles={{
              inactive: {
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
              },
              active: {
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
              },
            }}
            // backgroundColor={{inactive: `teritiary`}}
            color={{
              active: 'teritiary',
              inactive: 'secondary-opaque',
            }}
            name="close"
            onPress={onClose}
          />
        </View>
      ) : null}
      <Text style={[STYLES.fs2, STYLES.bold, STYLES.colorSecondary]}>
        {venue.name}
      </Text>
      <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorSecondary]}>
        {toFullAddress(venue.address)}
      </Text>
      <Separator style={{marginBottom: 0}} />
    </View>
  );
};
