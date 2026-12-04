export * from "./AsyncBytes"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object-oriented wrapper for a file descriptor.
 */
export class FileHandle extends ObjectiveC.NSObject{
    /**
     * The data currently available in the receiver.
     */
    availableData: Foundation.Data
    /**
     * Returns a file handle initialized from data in an unarchiver.
     * @paramLabel fileDescriptor
     * @paramLabel closeOnDealloc
     */
    constructor(fileDescriptor: Swift.Int32, closeOnDealloc: Swift.Bool);
    /**
     * Returns a file handle initialized from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Moves the file pointer to the specified offset within the file represented by the receiver.
     * @paramLabel toOffset
     */
    seek(toOffset: Swift.UInt64): void;
    /**
     * Truncates or extends the file represented by the file handle to a specified offset within the file and puts the file pointer at that position.
     * @paramLabel atOffset
     */
    truncate(atOffset: Swift.UInt64): void;
    /**
     * Causes all in-memory data and attributes of the file represented by the file handle to write to permanent storage.
     */
    synchronize(): void;
    /**
     * Disallows further access to the represented file or communications channel and signals end of file on communications channels that permit writing.
     */
    close(): void;
    /**
     * Returns a file handle initialized from data in an unarchiver.
     */
    constructor();
    /**
     * Posted when the file handle reads the data currently available in a file or at a communications channel.
     */
    static readCompletionNotification: Foundation.NSNotification.Name
    /**
     * The file handle associated with the standard input file.
     */
    static standardInput: Foundation.FileHandle
    /**
     * The file handle associated with the standard output file.
     */
    static standardOutput: Foundation.FileHandle
    /**
     * The file handle associated with the standard error file.
     */
    static standardError: Foundation.FileHandle
    /**
     * The file handle associated with a null device.
     */
    static nullDevice: Foundation.FileHandle
    /**
     * Returns a file handle initialized from data in an unarchiver.
     * @paramLabel forReadingAtPath
     */
    constructor(forReadingAtPath: Swift.String);
    /**
     * Returns a file handle initialized from data in an unarchiver.
     * @paramLabel forWritingAtPath
     */
    constructor(forWritingAtPath: Swift.String);
    /**
     * Returns a file handle initialized from data in an unarchiver.
     * @paramLabel forUpdatingAtPath
     */
    constructor(forUpdatingAtPath: Swift.String);
    /**
     * Returns a file handle initialized from data in an unarchiver.
     * @paramLabel forReadingFrom
     */
    constructor(forReadingFrom: Foundation.URL);
    /**
     * Returns a file handle initialized from data in an unarchiver.
     * @paramLabel forWritingTo
     */
    constructor(forWritingTo: Foundation.URL);
    /**
     * Returns a file handle initialized from data in an unarchiver.
     * @paramLabel forUpdating
     */
    constructor(forUpdating: Foundation.URL);
    /**
     * Reads from the file or communications channel in the background and posts a notification when finished.
     * @paramLabel forModes
     */
    readInBackgroundAndNotify(forModes: Foundation.RunLoop.Mode[]): void;
    /**
     * Reads from the file or communications channel in the background and posts a notification when finished.
     */
    readInBackgroundAndNotify(): void;
    /**
     * Reads to the end of file from the file or communications channel in the background and posts a notification when finished.
     * @paramLabel forModes
     */
    readToEndOfFileInBackgroundAndNotify(forModes: Foundation.RunLoop.Mode[]): void;
    /**
     * Reads to the end of file from the file or communications channel in the background and posts a notification when finished.
     */
    readToEndOfFileInBackgroundAndNotify(): void;
    /**
     * Accepts a socket connection (for stream-type sockets only) in the background and creates a file handle for the “near” (client) end of the communications channel.
     * @paramLabel forModes
     */
    acceptConnectionInBackgroundAndNotify(forModes: Foundation.RunLoop.Mode[]): void;
    /**
     * Accepts a socket connection (for stream-type sockets only) in the background and creates a file handle for the “near” (client) end of the communications channel.
     */
    acceptConnectionInBackgroundAndNotify(): void;
    /**
     * Asynchronously checks to see if data is available.
     * @paramLabel forModes
     */
    waitForDataInBackgroundAndNotify(forModes: Foundation.RunLoop.Mode[]): void;
    /**
     * Asynchronously checks to see if data is available.
     */
    waitForDataInBackgroundAndNotify(): void;
    /**
     * The block to use for reading the contents of the file handle asynchronously.
     */
    readabilityHandler: (param0: (Foundation.FileHandle))=> void
    /**
     * The block to use for writing the contents of the file handle asynchronously.
     */
    writeabilityHandler: (param0: (Foundation.FileHandle))=> void
    /**
     * Returns a file handle initialized from data in an unarchiver.
     * @paramLabel fileDescriptor
     */
    constructor(fileDescriptor: Swift.Int32);
    /**
     * The POSIX file descriptor associated with the receiver.
     */
    fileDescriptor: Swift.Int32
    /**
     * Reads the available data synchronously up to the end of file or maximum number of bytes.
     */
    readDataToEndOfFile(): Foundation.Data;
    /**
     * Reads data synchronously up to the specified number of bytes.
     * @paramLabel ofLength
     */
    readData(ofLength: Swift.Int): Foundation.Data;
    /**
     * Writes the specified data synchronously to the file handle.
     * @paramLabel _
     */
    write(param1: Foundation.Data): void;
    /**
     * The position of the file pointer within the file represented by the file handle.
     */
    offsetInFile: Swift.UInt64
    /**
     * Places the file pointer at the end of the file referenced by the file handle and returns the new file offset.
     */
    seekToEndOfFile(): Swift.UInt64;
    /**
     * Moves the file pointer to the specified offset within the file represented by the receiver.
     * @paramLabel toFileOffset
     */
    seek(toFileOffset: Swift.UInt64): void;
    /**
     * Truncates or extends the file represented by the file handle to a specified offset within the file and puts the file pointer at that position.
     * @paramLabel atOffset
     */
    truncateFile(atOffset: Swift.UInt64): void;
    /**
     * Causes all in-memory data and attributes of the file represented by the handle to write to permanent storage.
     */
    synchronizeFile(): void;
    /**
     * Disallows further access to the represented file or communications channel and signals end of file on communications channels that permit writing.
     */
    closeFile(): void;
    /**
     * Reads the available data synchronously up to the end of file or maximum number of bytes.
     */
    readToEnd(): Foundation.Data;
    /**
     * Reads data synchronously up to the specified number of bytes.
     * @paramLabel upToCount
     */
    read(upToCount: Swift.Int): Foundation.Data;
    /**
     * Gets the position of the file pointer within the file.
     */
    offset(): Swift.UInt64;
    /**
     * Places the file pointer at the end of the file referenced by the file handle and returns the new file offset.
     */
    seekToEnd(): Swift.UInt64;
    /**
     * Writes the specified data synchronously to the file handle.
     * @paramLabel contentsOf
     */
    write<T>(contentsOf: T): void;
    /**
     * The file’s contents, as an asynchronous sequence of bytes.
     */
    bytes: Foundation.FileHandle.AsyncBytes
}