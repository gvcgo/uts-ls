import MediaRoute2Info from '../../../android/media/MediaRoute2Info';
import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
export default interface OnGetControllerHintsListener {
    onGetControllerHints(param0: MediaRoute2Info): Bundle;
}
