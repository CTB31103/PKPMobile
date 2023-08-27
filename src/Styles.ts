import {StyleSheet, Dimensions} from 'react-native';

export const {height: ScreenHeight, width: ScreenWidth} =
  Dimensions.get('screen');

export const COLORS = {
  primary: '#008bf8',
  secondary: '#2e4057',
  teritiary: '#dd0426',

  primaryOpaque: '#008df884',
  secondaryOpaque: '#2e405789',
  teritiaryOpaque: '#dd042584',

  white: '#ffffff',
  light: '#f8fbff',
  offLight: '#f7f7ff',
};

export const STYLES = StyleSheet.create({
  width100: {
    width: '100%',
  },
  height100: {
    height: '100%',
  },
  page: {
    width: '100%',
    height: '100%',
  },

  flex: {
    flex: 1,
  },
  flexRow: {
    flexDirection: 'row',
  },
  flexCol: {
    flexDirection: 'column',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexWrap: {
    flexWrap: 'wrap',
  },
  flexJsb: {
    justifyContent: 'space-between',
  },

  mv5: {marginVertical: 5},
  mv10: {marginVertical: 10},
  mv15: {marginVertical: 15},
  mv20: {marginVertical: 20},
  mv25: {marginVertical: 25},
  mv30: {marginVertical: 30},

  mh5: {marginHorizontal: 5},
  mh10: {marginHorizontal: 10},
  mh15: {marginHorizontal: 15},
  mh20: {marginHorizontal: 20},
  mh25: {marginHorizontal: 25},
  mh30: {marginHorizontal: 30},

  mt5: {marginTop: 5},
  mt10: {marginTop: 10},
  mt15: {marginTop: 15},
  mt20: {marginTop: 20},
  mt25: {marginTop: 25},
  mt30: {marginTop: 30},

  mb5: {marginBottom: 5},
  mb10: {marginBottom: 10},
  mb15: {marginBottom: 15},
  mb20: {marginBottom: 20},
  mb25: {marginBottom: 25},
  mb30: {marginBottom: 30},

  ml5: {marginLeft: 5},
  ml10: {marginLeft: 10},
  ml15: {marginLeft: 15},
  ml20: {marginLeft: 20},
  ml25: {marginLeft: 25},
  ml30: {marginLeft: 30},

  mr5: {marginRight: 5},
  mr10: {marginRight: 10},
  mr15: {marginRight: 15},
  mr20: {marginRight: 20},
  mr25: {marginRight: 25},
  mr30: {marginRight: 30},

  pv5: {paddingVertical: 5},
  pv10: {paddingVertical: 10},
  pv15: {paddingVertical: 15},
  pv20: {paddingVertical: 20},
  pv25: {paddingVertical: 25},
  pv30: {paddingVertical: 30},

  ph5: {paddingHorizontal: 5},
  ph10: {paddingHorizontal: 10},
  ph15: {paddingHorizontal: 15},
  ph20: {paddingHorizontal: 20},
  ph25: {paddingHorizontal: 25},
  ph30: {paddingHorizontal: 30},

  pt5: {paddingTop: 5},
  pt10: {paddingTop: 10},
  pt15: {paddingTop: 15},
  pt20: {paddingTop: 20},
  pt25: {paddingTop: 25},
  pt30: {paddingTop: 30},

  pb5: {paddingBottom: 5},
  pb10: {paddingBottom: 10},
  pb15: {paddingBottom: 15},
  pb20: {paddingBottom: 20},
  pb25: {paddingBottom: 25},
  pb30: {paddingBottom: 30},

  pl5: {paddingLeft: 5},
  pl10: {paddingLeft: 10},
  pl15: {paddingLeft: 15},
  pl20: {paddingLeft: 20},
  pl25: {paddingLeft: 25},
  pl30: {paddingLeft: 30},

  pr5: {paddingRight: 5},
  pr10: {paddingRight: 10},
  pr15: {paddingRight: 15},
  pr20: {paddingRight: 20},
  pr25: {paddingRight: 25},
  pr30: {paddingRight: 30},

  fs05: {fontSize: 12.5},
  fs1: {fontSize: 15},
  fs2: {fontSize: 20},
  fs3: {fontSize: 25},
  fs4: {fontSize: 30},
  fs5: {fontSize: 35},

  bold: {fontWeight: 'bold'},
  textNormal: {fontWeight: 'normal'},
  textCenter: {textAlign: 'center'},

  rad10: {borderRadius: 10},
  rad15: {borderRadius: 15},
  rad20: {borderRadius: 20},
  rad30: {borderRadius: 30},

  bgPrimary: {backgroundColor: COLORS.primary},
  bgSecondary: {backgroundColor: COLORS.secondary},
  bgTeritiary: {backgroundColor: COLORS.teritiary},
  bgPrimaryOpaque: {backgroundColor: COLORS.primaryOpaque},
  bgSecondaryOpaque: {backgroundColor: COLORS.secondaryOpaque},
  bgTeritiaryOpaque: {backgroundColor: COLORS.teritiaryOpaque},
  bgWhite: {backgroundColor: COLORS.white},
  bgLight: {backgroundColor: COLORS.light},
  bgOffLight: {backgroundColor: COLORS.offLight},

  colorPrimary: {color: COLORS.primary},
  colorSecondary: {color: COLORS.secondary},
  colorTeritiary: {color: COLORS.teritiary},
  colorPrimaryOpaque: {color: COLORS.primaryOpaque},
  colorSecondaryOpaque: {color: COLORS.secondaryOpaque},
  colorTeritiaryOpaque: {color: COLORS.teritiaryOpaque},
  colorWhite: {color: COLORS.white},
  colorLight: {color: COLORS.light},
  colorOffLight: {color: COLORS.offLight},

  hidden: {opacity: 0},

  border: {borderWidth: 2, borderStyle: 'solid', borderColor: COLORS.secondary},

  relative: {
    position: 'relative',
  },
  absolute: {
    position: 'absolute',
  },

  top: {
    top: 0,
    left: 0,
  },
  bottom: {
    top: 'auto',
    left: 0,
  },
  fill: {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  overFlowHide: {
    overflow: 'hidden',
  },

  shadow1: {
    shadowColor: COLORS.secondary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    elevation: 8,
  },
});
