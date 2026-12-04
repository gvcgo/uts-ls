import StartElementListener from '../../android/sax/StartElementListener';
import EndTextElementListener from '../../android/sax/EndTextElementListener';
import Class from '../../java/lang/Class';
export default interface TextElementListener extends StartElementListener, EndTextElementListener {
}
