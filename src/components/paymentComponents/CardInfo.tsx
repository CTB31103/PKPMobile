import {Text, View} from 'react-native';
import {STYLES, ScreenHeight, ScreenWidth} from '../../Styles';
import {CardInfoCard} from './CardInfoCard';
import {TapIcon} from '../Icons';
import {colorFormatter} from '../../utils';
import {ICardInfo} from '../../interfaces';

type CardInfoProps = {
  type?: 'light' | 'blue';
  cardInfo?: ICardInfo;
  onPress?: () => void;
};

export const CardInfo = ({type = 'light'}: CardInfoProps) => {
  const isLight = type === 'light';

  const backgroundColor = isLight ? 'white' : 'primary-opaque';

  return (
    <CardInfoCard color={backgroundColor}>
      <View
        style={[
          STYLES.flexCol,
          STYLES.width100,
          STYLES.height100,
          {justifyContent: 'space-between'},
        ]}>
        <View
          style={[
            STYLES.flexRow,
            STYLES.center,

            {justifyContent: 'space-between'},
          ]}>
          <Text
            style={[
              isLight ? STYLES.colorSecondary : STYLES.colorWhite,

              STYLES.bold,
              STYLES.fs3,
            ]}>
            Card Type
          </Text>
          <View
            style={[
              STYLES.center,
              // STYLES.shadow1,
              // {backgroundColor: colorFormatter(backgroundColor), opacity: 0},
            ]}>
            <TapIcon
              name="trash"
              size={STYLES.fs3.fontSize}
              onPress={() => {}}
              color={{
                active: 'teritiary',
                inactive: isLight ? 'secondary' : 'white',
              }}
            />
          </View>
        </View>
        <View style={[STYLES.flexCol]}>
          <View
            style={[
              STYLES.flexRow,
              STYLES.center,
              {justifyContent: 'space-between'},
            ]}>
            <Text
              style={[
                STYLES.fs2,
                isLight ? STYLES.colorSecondary : STYLES.colorWhite,
                STYLES.shadow1,
                STYLES.bold,
              ]}>
              **** **** **** 1212
            </Text>
            <Text
              style={[
                STYLES.fs2,
                isLight ? STYLES.colorSecondary : STYLES.colorWhite,
                STYLES.shadow1,
                STYLES.bold,
              ]}>
              05/24
            </Text>
          </View>
          <View
            style={[
              STYLES.flexRow,
              STYLES.center,
              {justifyContent: 'space-between', marginTop: 10},
            ]}>
            <Text
              style={[
                STYLES.fs2,
                isLight ? STYLES.colorSecondary : STYLES.colorWhite,
              ]}>
              John Doe
            </Text>
          </View>
        </View>
      </View>
    </CardInfoCard>
  );
};
