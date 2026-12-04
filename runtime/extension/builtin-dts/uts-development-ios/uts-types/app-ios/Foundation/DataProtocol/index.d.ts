import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Self from 'Self';

/**
 * A protocol that provides consistent data access to the bytes underlying contiguous and noncontiguous data buffers.
 */
export interface DataProtocol<DataProtocol, Self.Regions, Self.SubSequence, Self.Regions.Element, Self.Regions.Element.SubSequence> extends RandomAccessCollection, BidirectionalCollection, Collection, Sequence{
    /**
     * A collection of buffers that make up the whole of the type conforming to a data protocol. 
     */
    regions: Self.Regions
    /**
     * @paramLabel of
     * @paramLabel in
     */
    firstRange<DataProtocol, D, R>(of: D, _in: R): Swift.Range<Self.Index>;
    /**
     * @paramLabel of
     * @paramLabel in
     */
    lastRange<DataProtocol, D, R>(of: D, _in: R): Swift.Range<Self.Index>;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     * @paramLabel count
     */
    copyBytes<DataProtocol>(to: Swift.UnsafeMutableRawBufferPointer, count: Swift.Int): Swift.Int;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     * @paramLabel count
     */
    copyBytes<DataProtocol, DestinationType>(to: Swift.UnsafeMutableBufferPointer<DestinationType>, count: Swift.Int): Swift.Int;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     * @paramLabel from
     */
    copyBytes<DataProtocol, R>(to: Swift.UnsafeMutableRawBufferPointer, from: R): Swift.Int;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     * @paramLabel from
     */
    copyBytes<DataProtocol, DestinationType, R>(to: Swift.UnsafeMutableBufferPointer<DestinationType>, from: R): Swift.Int;
    /**
     * @paramLabel of
     */
    firstRange<DataProtocol, D>(of: D): Swift.Range<Self.Index>;
    /**
     * @paramLabel of
     */
    lastRange<DataProtocol, D>(of: D): Swift.Range<Self.Index>;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     */
    copyBytes<DataProtocol>(to: Swift.UnsafeMutableRawBufferPointer): Swift.Int;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     */
    copyBytes<DataProtocol, DestinationType>(to: Swift.UnsafeMutableBufferPointer<DestinationType>): Swift.Int;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     * @paramLabel count
     */
    copyBytes<DataProtocol>(to: Swift.UnsafeMutableRawBufferPointer, count: Swift.Int): Swift.Int;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     * @paramLabel count
     */
    copyBytes<DataProtocol, DestinationType>(to: Swift.UnsafeMutableBufferPointer<DestinationType>, count: Swift.Int): Swift.Int;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     * @paramLabel from
     */
    copyBytes<DataProtocol, R>(to: Swift.UnsafeMutableRawBufferPointer, from: R): Swift.Int;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     * @paramLabel from
     */
    copyBytes<DataProtocol, DestinationType, R>(to: Swift.UnsafeMutableBufferPointer<DestinationType>, from: R): Swift.Int;
    /**
     * @paramLabel of
     * @paramLabel in
     */
    firstRange<DataProtocol, D, R>(of: D, _in: R): Swift.Range<Self.Index>;
    /**
     * @paramLabel of
     * @paramLabel in
     */
    lastRange<DataProtocol, D, R>(of: D, _in: R): Swift.Range<Self.Index>;
    /**
     * Copies the provided number of bytes from the start of the type into a raw memory buffer.
     * @paramLabel to
     * @paramLabel from
     */
    copyBytes<DataProtocol, DestinationType, R>(to: Swift.UnsafeMutableBufferPointer<DestinationType>, from: R): void;
}