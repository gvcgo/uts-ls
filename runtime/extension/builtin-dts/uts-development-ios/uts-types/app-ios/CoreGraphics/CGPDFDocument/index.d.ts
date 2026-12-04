import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A document that contains PDF (Portable Document Format) drawing information.
 */
export class CGPDFDocument{
    /**
     * Creates a Core Graphics PDF document using data specified by a URL.
     * @paramLabel _
     */
    constructor(param1: CoreGraphics.CGDataProvider);
    /**
     * Creates a Core Graphics PDF document using data specified by a URL.
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFURL);
    /**
     * Returns the major and minor version numbers of a Core Graphics PDF document.
     * @paramLabel majorVersion
     * @paramLabel minorVersion
     */
    getVersion(majorVersion: Swift.UnsafeMutablePointer<Swift.Int32>, minorVersion: Swift.UnsafeMutablePointer<Swift.Int32>): void;
    /**
     * Returns whether the specified PDF file is encrypted.
     */
    isEncrypted: Swift.Bool
    /**
     * Unlocks an encrypted PDF document when a valid password is supplied.
     * @paramLabel _
     */
    unlockWithPassword(param1: Swift.UnsafePointer<Swift.Int8>): Swift.Bool;
    /**
     * Returns whether the specified PDF document is currently unlocked.
     */
    isUnlocked: Swift.Bool
    /**
     * Returns whether a PDF document allows printing.
     */
    allowsPrinting: Swift.Bool
    /**
     * Returns whether the specified PDF document allows copying.
     */
    allowsCopying: Swift.Bool
    /**
     * Returns the number of pages in a PDF document.
     */
    numberOfPages: Swift.Int
    /**
     * Returns a page from a Core Graphics PDF document.
     * @paramLabel at
     */
    page(at: Swift.Int): CoreGraphics.CGPDFPage;
    /**
     * Returns the document catalog of a Core Graphics PDF document.
     */
    catalog: Swift.OpaquePointer
    /**
     * Gets the information dictionary for a PDF document.
     */
    info: Swift.OpaquePointer
    /**
     * Gets the file identifier for a PDF document.
     */
    fileIdentifier: Swift.OpaquePointer
    /**
     * Returns the type identifier for Core Graphics PDF documents.
     */
    static typeID: Swift.UInt
    outline: CoreFoundation.CFDictionary
    accessPermissions: CoreGraphics.CGPDFAccessPermissions
}