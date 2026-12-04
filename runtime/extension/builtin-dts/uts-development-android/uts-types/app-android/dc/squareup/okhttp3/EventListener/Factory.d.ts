import Call from '../../../../dc/squareup/okhttp3/Call';
import Class from '../../../../java/lang/Class';
import EventListener from '../../../../dc/squareup/okhttp3/EventListener';
export default interface Factory {
    create(param0: Call): EventListener;
}
