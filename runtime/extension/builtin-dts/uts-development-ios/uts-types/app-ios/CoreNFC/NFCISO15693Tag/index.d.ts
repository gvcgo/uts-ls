import * as CoreNFC from 'CoreNFC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An interface for interacting with an ISO 15693 tag.
 */
export interface NFCISO15693Tag<NFCISO15693Tag> extends NFCNDEFTag, NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * The unique hardware identifier of the tag.
     */
    identifier: Foundation.Data
    /**
     * The IC manufacturer code of the tag.
     */
    icManufacturerCode: Swift.Int
    /**
     * The IC serial number assigned to the tag by the manufacturer.
     */
    icSerialNumber: Foundation.Data
    /**
     * @paramLabel commandConfiguration
     * @paramLabel completionHandler
     */
    sendCustomCommand<NFCISO15693Tag>(commandConfiguration: CoreNFC.NFCISO15693CustomCommandConfiguration, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel readConfiguration
     * @paramLabel completionHandler
     */
    readMultipleBlock<NFCISO15693Tag>(readConfiguration: CoreNFC.NFCISO15693ReadMultipleBlocksConfiguration, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Sends a Stay Quiet command (0x02 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel completionHandler
     */
    stayQuiet<NFCISO15693Tag>(completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends a Stay Quiet command (0x02 command code), as defined in the ISO 15693-3 specification, to the tag.
     */
    stayQuiet<NFCISO15693Tag>(): void;
    /**
     * Sends a Read Single Block command (0x20 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel completionHandler
     */
    readSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.UInt8, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Sends a Read Single Block command (0x20 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     */
    readSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.UInt8): Foundation.Data;
    /**
     * Sends the Write Single Block command (0x21 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel dataBlock
     * @paramLabel completionHandler
     */
    writeSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.UInt8, dataBlock: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Write Single Block command (0x21 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel dataBlock
     */
    writeSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.UInt8, dataBlock: Foundation.Data): void;
    /**
     * Sends the Lock Block command (0x22 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel completionHandler
     */
    lockBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.UInt8, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Lock Block command (0x22 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     */
    lockBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.UInt8): void;
    /**
     * Sends the Read Multiple Blocks command (0x23 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel completionHandler
     */
    readMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, completionHandler: (param0: [Foundation.Data[], Error])=> void): void;
    /**
     * Sends the Read Multiple Blocks command (0x23 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockRange
     */
    readMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange): Foundation.Data[];
    /**
     * Sends the Write Multiple Blocks command (0x24 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel dataBlocks
     * @paramLabel completionHandler
     */
    writeMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, dataBlocks: Foundation.Data[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Write Multiple Blocks command (0x24 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel dataBlocks
     */
    writeMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, dataBlocks: Foundation.Data[]): void;
    /**
     * Sends the Select command (0x25 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel completionHandler
     */
    select<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Select command (0x25 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     */
    select<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag): void;
    /**
     * Sends the Reset To Ready command (0x26 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel completionHandler
     */
    resetToReady<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Reset To Ready command (0x26 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     */
    resetToReady<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag): void;
    /**
     * Sends the Write AFI command (0x27 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel afi
     * @paramLabel completionHandler
     */
    writeAFI<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, afi: Swift.UInt8, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Write AFI command (0x27 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel afi
     */
    writeAFI<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, afi: Swift.UInt8): void;
    /**
     * Sends the Lock AFI command (0x28 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel completionHandler
     */
    lockAFI<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Lock AFI command (0x28 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     */
    lockAFI<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag): void;
    /**
     * Sends the Write DSFID command (0x29 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel dsfid
     * @paramLabel completionHandler
     */
    writeDSFID<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, dsfid: Swift.UInt8, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Write DSFID command (0x29 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel dsfid
     */
    writeDSFID<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, dsfid: Swift.UInt8): void;
    /**
     * Sends the Lock DSFID command (0x2A command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel completionHandler
     */
    lockDFSID<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel completionHandler
     */
    lockDSFID<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel requestFlags
     */
    lockDSFID<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag): void;
    /**
     * Sends the Get System Information command (0x2B command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel completionHandler
     */
    getSystemInfo<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, completionHandler: (param0: [Swift.Int, Swift.Int, Swift.Int, Swift.Int, Swift.Int, Error])=> void): void;
    /**
     * Sends the Get Multiple Block Security Status command (0x2C command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel completionHandler
     */
    getMultipleBlockSecurityStatus<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, completionHandler: (param0: [Foundation.NSNumber[], Error])=> void): void;
    /**
     * Sends the Get Multiple Block Security Status command (0x2C command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockRange
     */
    getMultipleBlockSecurityStatus<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange): Foundation.NSNumber[];
    /**
     * Sends a custom command (0xA0 to 0xDF command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel customCommandCode
     * @paramLabel customRequestParameters
     * @paramLabel completionHandler
     */
    customCommand<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, customCommandCode: Swift.Int, customRequestParameters: Foundation.Data, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Sends a custom command (0xA0 to 0xDF command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel customCommandCode
     * @paramLabel customRequestParameters
     */
    customCommand<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, customCommandCode: Swift.Int, customRequestParameters: Foundation.Data): Foundation.Data;
    /**
     * Sends the Extended Read Single Block command (0x30 command code), as defined in the NFC Forum Type 5 tag specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel completionHandler
     */
    extendedReadSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.Int, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Sends the Extended Read Single Block command (0x30 command code), as defined in the NFC Forum Type 5 tag specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     */
    extendedReadSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.Int): Foundation.Data;
    /**
     * Sends the Extended Write Single Block command (0x31 command code), as defined in the NFC Forum Type 5 tag specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel dataBlock
     * @paramLabel completionHandler
     */
    extendedWriteSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.Int, dataBlock: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Extended Write Single Block command (0x31 command code), as defined in the NFC Forum Type 5 tag specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel dataBlock
     */
    extendedWriteSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.Int, dataBlock: Foundation.Data): void;
    /**
     * Sends the Extended Lock Single Block command (0x32 command code), as defined in the NFC Forum Type 5 tag specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel completionHandler
     */
    extendedLockBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.Int, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sends the Extended Lock Single Block command (0x32 command code), as defined in the NFC Forum Type 5 tag specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     */
    extendedLockBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.Int): void;
    /**
     * Sends the Extended Read Multiple Block command (0x33 command code), as defined in the NFC Forum Type 5 tag specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel completionHandler
     */
    extendedReadMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, completionHandler: (param0: [Foundation.Data[], Error])=> void): void;
    /**
     * Sends the Extended Read Multiple Block command (0x33 command code), as defined in the NFC Forum Type 5 tag specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockRange
     */
    extendedReadMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange): Foundation.Data[];
    /**
     * Sends a Read Single Block command (0x20 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel resultHandler
     */
    readSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.UInt8, resultHandler: (param0: (Swift.Result<Foundation.Data, Error>))=> void): void;
    /**
     * Sends the Read Multiple Blocks command (0x23 command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel resultHandler
     */
    readMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Sends the Get System Information command (0x2B command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel resultHandler
     */
    getSystemInfo<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, resultHandler: (param0: (Swift.Result<CoreNFC.NFCISO15693SystemInfo, Error>))=> void): void;
    /**
     * @paramLabel requestFlags
     */
    systemInfo<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag): CoreNFC.NFCISO15693SystemInfo;
    /**
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel resultHandler
     */
    fastReadMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel blockRange
     */
    fastReadMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange): Foundation.Data[];
    /**
     * Sends a custom command (0xA0 to 0xDF command code), as defined in the ISO 15693-3 specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel customCommandCode
     * @paramLabel customRequestParameters
     * @paramLabel resultHandler
     */
    customCommand<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, customCommandCode: Swift.Int, customRequestParameters: Foundation.Data, resultHandler: (param0: (Swift.Result<Foundation.Data, Error>))=> void): void;
    /**
     * Sends the Extended Read Single Block command (0x30 command code), as defined in the NFC Forum Type 5 tag specification, to the tag.
     * @paramLabel requestFlags
     * @paramLabel blockNumber
     * @paramLabel resultHandler
     */
    extendedReadSingleBlock<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockNumber: Swift.Int, resultHandler: (param0: (Swift.Result<Foundation.Data, Error>))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel dataBlocks
     * @paramLabel completionHandler
     */
    extendedWriteMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, dataBlocks: Foundation.Data[], completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel dataBlocks
     */
    extendedWriteMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, dataBlocks: Foundation.Data[]): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel cryptoSuiteIdentifier
     * @paramLabel message
     * @paramLabel resultHandler
     */
    authenticate<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, cryptoSuiteIdentifier: Swift.Int, message: Foundation.Data, resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel cryptoSuiteIdentifier
     * @paramLabel message
     */
    authenticate<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, cryptoSuiteIdentifier: Swift.Int, message: Foundation.Data): [CoreNFC.NFCISO15693ResponseFlag, Foundation.Data];
    /**
     * @paramLabel requestFlags
     * @paramLabel keyIdentifier
     * @paramLabel message
     * @paramLabel resultHandler
     */
    keyUpdate<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, keyIdentifier: Swift.Int, message: Foundation.Data, resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel keyIdentifier
     * @paramLabel message
     */
    keyUpdate<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, keyIdentifier: Swift.Int, message: Foundation.Data): [CoreNFC.NFCISO15693ResponseFlag, Foundation.Data];
    /**
     * @paramLabel requestFlags
     * @paramLabel cryptoSuiteIdentifier
     * @paramLabel message
     * @paramLabel completionHandler
     */
    challenge<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, cryptoSuiteIdentifier: Swift.Int, message: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel cryptoSuiteIdentifier
     * @paramLabel message
     */
    challenge<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, cryptoSuiteIdentifier: Swift.Int, message: Foundation.Data): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel resultHandler
     */
    readBuffer<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * @paramLabel requestFlags
     */
    readBuffer<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag): [CoreNFC.NFCISO15693ResponseFlag, Foundation.Data];
    /**
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel resultHandler
     */
    extendedGetMultipleBlockSecurityStatus<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, resultHandler: (param0: (Swift.Result<CoreNFC.NFCISO15693MultipleBlockSecurityStatus, Error>))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel blockRange
     */
    extendedGetMultipleBlockSecurityStatus<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange): CoreNFC.NFCISO15693MultipleBlockSecurityStatus;
    /**
     * @paramLabel requestFlags
     * @paramLabel blockRange
     * @paramLabel resultHandler
     */
    extendedFastReadMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange, resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel blockRange
     */
    extendedFastReadMultipleBlocks<NFCISO15693Tag>(requestFlags: CoreNFC.NFCISO15693RequestFlag, blockRange: Foundation._NSRange): Foundation.Data[];
    /**
     * @paramLabel requestFlags
     * @paramLabel commandCode
     * @paramLabel data
     * @paramLabel resultHandler
     */
    sendRequest<NFCISO15693Tag>(requestFlags: Swift.Int, commandCode: Swift.Int, data: Foundation.Data, resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * @paramLabel requestFlags
     * @paramLabel commandCode
     * @paramLabel data
     */
    sendRequest<NFCISO15693Tag>(requestFlags: Swift.Int, commandCode: Swift.Int, data: Foundation.Data): [CoreNFC.NFCISO15693ResponseFlag, Foundation.Data];
}