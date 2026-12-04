import 1 from '../../android/media/MediaCasException/1';
import NotProvisionedException from '../../android/media/MediaCasException/NotProvisionedException';
import ResourceBusyException from '../../android/media/MediaCasException/ResourceBusyException';
import Class from '../../java/lang/Class';
import InsufficientResourceException from '../../android/media/MediaCasException/InsufficientResourceException';
import DeniedByServerException from '../../android/media/MediaCasException/DeniedByServerException';
import UnsupportedCasException from '../../android/media/MediaCasException/UnsupportedCasException';
import Exception from '../../java/lang/Exception';
export default class MediaCasException extends Exception {
    public static class: Class<MediaCasException>;
    static DeniedByServerException: typeof DeniedByServerException;
    static UnsupportedCasException: typeof UnsupportedCasException;
    static ResourceBusyException: typeof ResourceBusyException;
    static NotProvisionedException: typeof NotProvisionedException;
    static InsufficientResourceException: typeof InsufficientResourceException;
    public constructor(param0: any);
}
