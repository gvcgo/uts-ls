import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
import UploadProgressListener from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadProgressListener';
export default class CountingSink extends okio.ForwardingSink {
    public static class: Class<CountingSink>;
    public constructor(param0: okio.Sink, param1: Number, param2: UploadProgressListener);
    public write(param0: okio.Buffer, param1: number): void;
}
