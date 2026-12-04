import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A one-way communications channel between related processes.
 */
export class Pipe extends ObjectiveC.NSObject{
    /**
     * The receiver's read file handle.
     */
    fileHandleForReading: Foundation.FileHandle
    /**
     * The receiver's write file handle.
     */
    fileHandleForWriting: Foundation.FileHandle
    constructor();
}