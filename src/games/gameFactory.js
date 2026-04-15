import standardGame from './rules/standardGame';
import cricket from './rules/cricket';
import cutThroatCricket from './rules/cutThroatCricket';
import aroundClock from './rules/aroundTheClock';
import bermuda from './rules/bermudaTriangle';
import shanghai from './rules/shanghai';
import halveIt from './rules/halveIt';

export const GameFactory = {
  standard301: standardGame(301),
  standard501: standardGame(501),
  standard701: standardGame(701),
  standard1001: standardGame(1001),
  cricket,
  cutThroatCricket,
  aroundClock,
  bermuda,
  shanghai,
  halveIt,

  getGame(mode) {
    return this[mode];
  }
};
