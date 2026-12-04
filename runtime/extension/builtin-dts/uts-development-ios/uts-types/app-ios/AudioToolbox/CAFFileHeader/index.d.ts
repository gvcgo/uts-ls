import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFFileHeader{
    constructor();
    /**
     * @paramLabel mFileType
     * @paramLabel mFileVersion
     * @paramLabel mFileFlags
     */
    constructor(mFileType: Swift.UInt32, mFileVersion: Swift.UInt16, mFileFlags: Swift.UInt16);
}