import {View} from 'react-native';
import {TitleHeader} from '../separators';
import {IVenue} from '../../interfaces';
import {COLORS, STYLES} from '../../Styles';
import {Loading} from '../Icons';
import {VenueCard} from '../cards';

type VenueListProps = {
  title?: string;
  center?: boolean;
  loading?: boolean;
  venues: IVenue[];
  onVenuePress: (venue: IVenue) => void;
};

export const VenueList = ({
  title,
  center,
  loading,
  venues,
  onVenuePress,
}: VenueListProps) => {
  return (
    <View>
      {title ? (
        <TitleHeader
          title={title}
          center={center}
          styles={{root: {marginBottom: 0}}}
        />
      ) : null}

      <View style={[STYLES.flexRow, {flexWrap: 'wrap'}]}>
        {loading ? (
          <View style={[STYLES.width100, STYLES.center, STYLES.mv20]}>
            <Loading color={COLORS.secondary} size={STYLES.fs3.fontSize} />
          </View>
        ) : (
          venues.map(venue => {
            return (
              <VenueCard
                key={venue.venueId}
                onPress={() => onVenuePress(venue)}
                venue={venue}
              />
            );
          })
        )}
      </View>
    </View>
  );
};
