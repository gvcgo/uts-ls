import * as CoreML from 'CoreML';
import * as Foundation from 'Foundation';

export interface MLWritable<MLWritable> extends NSObjectProtocol{
    /**
     * @paramLabel to
     */
    write<MLWritable>(to: Foundation.URL): void;
}