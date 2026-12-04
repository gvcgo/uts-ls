export * from "./SIMD3"
export * from "./SIMD64"
export * from "./SIMD32"
export * from "./SIMD16"
export * from "./SIMD8"
export * from "./SIMD4"
export * from "./SIMD2"
export * from "./UnsafeRawBufferPointer"
export * from "./UnsafeMutableRawBufferPointer"
export * from "./UnsafeBufferPointer"
export * from "./UnsafeMutableBufferPointer"
export * from "./Int"
export * from "./UInt"
export * from "./Int64"
export * from "./UInt64"
export * from "./Int32"
export * from "./UInt32"
export * from "./Int16"
export * from "./UInt16"
export * from "./Int8"
export * from "./UInt8"
export * from "./Double"
export * from "./Float"
export * from "./Float16"
export * from "./SIMDMask"
export * from "./SIMD"
export * from "./SIMDScalar"
export * from "./SIMDStorage"
export * from "./Zip2Sequence"
export * from "./CVarArg"
export * from "./UnfoldSequence"
export * from "./CommandLine"
export * from "./CustomPlaygroundDisplayConvertible"
export * from "./MirrorPath"
export * from "./CustomLeafReflectable"
export * from "./CustomReflectable"
export * from "./Mirror"
export * from "./InstantProtocol"
export * from "./DurationProtocol"
export * from "./Duration"
export * from "./CollectionOfOne"
export * from "./CollectionDifference"
export * from "./Unicode"
export * from "./UnicodeCodec"
export * from "./UnicodeDecodingResult"
export * from "./UnsafeMutableRawPointer"
export * from "./UnsafeRawPointer"
export * from "./UnsafeMutablePointer"
export * from "./UnsafePointer"
export * from "./Unmanaged"
export * from "./Substring"
export * from "./DefaultStringInterpolation"
export * from "./StringProtocol"
export * from "./String"
export * from "./StrideThrough"
export * from "./StrideThroughIterator"
export * from "./StrideTo"
export * from "./StrideToIterator"
export * from "./Strideable"
export * from "./StaticString"
export * from "./Slice"
export * from "./SetAlgebra"
export * from "./Set"
export * from "./IteratorSequence"
export * from "./DropWhileSequence"
export * from "./PrefixSequence"
export * from "./DropFirstSequence"
export * from "./Sequence"
export * from "./IteratorProtocol"
export * from "./ReversedCollection"
export * from "./Result"
export * from "./Repeated"
export * from "./RangeReplaceableCollection"
export * from "./UnboundedRange_"
export * from "./PartialRangeFrom"
export * from "./PartialRangeThrough"
export * from "./PartialRangeUpTo"
export * from "./Range"
export * from "./RangeExpression"
export * from "./RandomAccessCollection"
export * from "./SystemRandomNumberGenerator"
export * from "./RandomNumberGenerator"
export * from "./LazyPrefixWhileSequence"
export * from "./Never"
export * from "./CustomDebugStringConvertible"
export * from "./LosslessStringConvertible"
export * from "./CustomStringConvertible"
export * from "./TextOutputStreamable"
export * from "./TextOutputStream"
export * from "./OptionSet"
export * from "./Optional"
export * from "./ObjectIdentifier"
export * from "./MutableCollection"
export * from "./MemoryLayout"
export * from "./LazyMapSequence"
export * from "./ManagedBufferPointer"
export * from "./ManagedBuffer"
export * from "./LazySequence"
export * from "./LazySequenceProtocol"
export * from "./LazyCollectionProtocol"
export * from "./KeyValuePairs"
export * from "./_AppendKeyPath"
export * from "./ReferenceWritableKeyPath"
export * from "./WritableKeyPath"
export * from "./KeyPath"
export * from "./PartialKeyPath"
export * from "./AnyKeyPath"
export * from "./JoinedSequence"
export * from "./SignedInteger"
export * from "./UnsignedInteger"
export * from "./FixedWidthInteger"
export * from "./BinaryInteger"
export * from "./SignedNumeric"
export * from "./Numeric"
export * from "./AdditiveArithmetic"
export * from "./DefaultIndices"
export * from "./Identifiable"
export * from "./Hasher"
export * from "./AnyHashable"
export * from "./Hashable"
export * from "./BinaryFloatingPoint"
export * from "./FloatingPointRoundingRule"
export * from "./FloatingPointClassification"
export * from "./FloatingPointSign"
export * from "./FloatingPoint"
export * from "./FlattenSequence"
export * from "./LazyFilterSequence"
export * from "./AnyRandomAccessCollection"
export * from "./AnyBidirectionalCollection"
export * from "./AnyCollection"
export * from "./AnyIndex"
export * from "./AnySequence"
export * from "./AnyIterator"
export * from "./Error"
export * from "./Equatable"
export * from "./EmptyCollection"
export * from "./LazyDropWhileSequence"
export * from "./Dictionary"
export * from "./CVaListPointer"
export * from "./OpaquePointer"
export * from "./ClosedRange"
export * from "./ContiguousArray"
export * from "./UnsafeSendable"
export * from "./Sendable"
export * from "./StringInterpolationProtocol"
export * from "./ExpressibleByStringInterpolation"
export * from "./ExpressibleByDictionaryLiteral"
export * from "./ExpressibleByArrayLiteral"
export * from "./ExpressibleByStringLiteral"
export * from "./ExpressibleByExtendedGraphemeClusterLiteral"
export * from "./ExpressibleByUnicodeScalarLiteral"
export * from "./ExpressibleByBooleanLiteral"
export * from "./ExpressibleByFloatLiteral"
export * from "./ExpressibleByIntegerLiteral"
export * from "./ExpressibleByNilLiteral"
export * from "./CaseIterable"
export * from "./RawRepresentable"
export * from "./Comparable"
export * from "./Collection"
export * from "./IndexingIterator"
export * from "./CodingKeyRepresentable"
export * from "./DecodingError"
export * from "./EncodingError"
export * from "./CodingUserInfoKey"
export * from "./SingleValueDecodingContainer"
export * from "./SingleValueEncodingContainer"
export * from "./UnkeyedDecodingContainer"
export * from "./UnkeyedEncodingContainer"
export * from "./KeyedDecodingContainer"
export * from "./KeyedDecodingContainerProtocol"
export * from "./KeyedEncodingContainer"
export * from "./KeyedEncodingContainerProtocol"
export * from "./Decoder"
export * from "./Encoder"
export * from "./CodingKey"
export * from "./Decodable"
export * from "./Encodable"
export * from "./Character"
export * from "./AutoreleasingUnsafeMutablePointer"
export * from "./Bool"
export * from "./BidirectionalCollection"
export * from "./ArraySlice"
export * from "./Array"
export * from "./EnumeratedSequence"

import * as OutputEncoding from 'OutputEncoding';
import * as T from 'T';
import * as Any from 'Any';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 */
export function min<T>(param1: T, param2: T): T;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function min<T>(param1: T, param2: T, param3: T, param4: T[]): T;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function max<T>(param1: T, param2: T): T;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function max<T>(param1: T, param2: T, param3: T, param4: T[]): T;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel file
 * @paramLabel line
 */
export function assert(param1: (param0: void)=> Swift.Bool, param2: (param0: void)=> Swift.String, file: Swift.StaticString, line: Swift.UInt): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel file
 * @paramLabel line
 */
export function precondition(param1: (param0: void)=> Swift.Bool, param2: (param0: void)=> Swift.String, file: Swift.StaticString, line: Swift.UInt): void;
/**
 * @paramLabel _
 * @paramLabel file
 * @paramLabel line
 */
export function assertionFailure(param1: (param0: void)=> Swift.String, file: Swift.StaticString, line: Swift.UInt): void;
/**
 * @paramLabel _
 * @paramLabel file
 * @paramLabel line
 */
export function preconditionFailure(param1: (param0: void)=> Swift.String, file: Swift.StaticString, line: Swift.UInt): Swift.Never;
/**
 * @paramLabel _
 * @paramLabel file
 * @paramLabel line
 */
export function fatalError(param1: (param0: void)=> Swift.String, file: Swift.StaticString, line: Swift.UInt): Swift.Never;
/**
 * @paramLabel _
 * @paramLabel to
 */
export function unsafeBitCast<T, U>(param1: T, to: U): U;
/**
 * @paramLabel _
 * @paramLabel to
 */
export function unsafeDowncast<T>(param1: Swift.AnyObject, to: T): T;
/**
 * @paramLabel of
 */
export function type<T, Metatype>(of: T): Metatype;
/**
 * @paramLabel _
 * @paramLabel do
 */
export function withoutActuallyEscaping<ClosureType, ResultType>(param1: ClosureType, _do: (param0: (ClosureType))=> ResultType): ResultType;
/**
 * @paramLabel _
 * @paramLabel to
 * @paramLabel name
 * @paramLabel indent
 * @paramLabel maxDepth
 * @paramLabel maxItems
 */
export function dump<T, TargetStream>(param1: T, to: TargetStream, name: Swift.String, indent: Swift.Int, maxDepth: Swift.Int, maxItems: Swift.Int): T;
/**
 * @paramLabel _
 * @paramLabel name
 * @paramLabel indent
 * @paramLabel maxDepth
 * @paramLabel maxItems
 */
export function dump<T>(param1: T, name: Swift.String, indent: Swift.Int, maxDepth: Swift.Int, maxItems: Swift.Int): T;
/**
 * @paramLabel strippingNewline
 */
export function readLine(strippingNewline: Swift.Bool): Swift.String;
/**
 * @paramLabel _
 */
export function abs<T>(param1: T): T;
/**
 * @paramLabel _
 */
export function numericCast<T, U>(param1: T): U;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function withExtendedLifetime<T, Result>(param1: T, param2: (param0: void)=> Result): Result;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function withExtendedLifetime<T, Result>(param1: T, param2: (param0: (T))=> Result): Result;
/**
 * @paramLabel to
 * @paramLabel _
 */
export function withUnsafeMutablePointer<T, Result>(to: T, param2: (param0: (Swift.UnsafeMutablePointer<T>))=> Result): Result;
/**
 * @paramLabel to
 * @paramLabel _
 */
export function withUnsafePointer<T, Result>(to: T, param2: (param0: (Swift.UnsafePointer<T>))=> Result): Result;
/**
 * @paramLabel to
 * @paramLabel _
 */
export function withUnsafePointer<T, Result>(to: T, param2: (param0: (Swift.UnsafePointer<T>))=> Result): Result;
/**
 * @paramLabel _
 */
export function isKnownUniquelyReferenced<T>(param1: T): Swift.Bool;
/**
 * @paramLabel _
 */
export function isKnownUniquelyReferenced<T>(param1: T): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function swap<T>(param1: T, param2: T): void;
/**
 * @paramLabel _
 * @paramLabel separator
 * @paramLabel terminator
 */
export function print(param1: any[], separator: Swift.String, terminator: Swift.String): void;
/**
 * @paramLabel _
 * @paramLabel separator
 * @paramLabel terminator
 */
export function debugPrint(param1: any[], separator: Swift.String, terminator: Swift.String): void;
/**
 * @paramLabel _
 * @paramLabel separator
 * @paramLabel terminator
 * @paramLabel to
 */
export function print<Target>(param1: any[], separator: Swift.String, terminator: Swift.String, to: Target): void;
/**
 * @paramLabel _
 * @paramLabel separator
 * @paramLabel terminator
 * @paramLabel to
 */
export function debugPrint<Target>(param1: any[], separator: Swift.String, terminator: Swift.String, to: Target): void;
/**
 * @paramLabel _
 * @paramLabel count
 */
export function repeatElement<T>(param1: T, count: Swift.Int): Swift.Repeated<T>;
/**
 * @paramLabel from
 * @paramLabel to
 * @paramLabel by
 */
export function stride<T>(from: T, to: T, by: T.Stride): Swift.StrideTo<T>;
/**
 * @paramLabel from
 * @paramLabel through
 * @paramLabel by
 */
export function stride<T>(from: T, through: T, by: T.Stride): Swift.StrideThrough<T>;
/**
 * @paramLabel byteCount
 * @paramLabel alignment
 * @paramLabel _
 */
export function withUnsafeTemporaryAllocation<R>(byteCount: Swift.Int, alignment: Swift.Int, param3: (param0: (Swift.UnsafeMutableRawBufferPointer))=> R): R;
/**
 * @paramLabel of
 * @paramLabel capacity
 * @paramLabel _
 */
export function withUnsafeTemporaryAllocation<T, R>(of: T, capacity: Swift.Int, param3: (param0: (Swift.UnsafeMutableBufferPointer<T>))=> R): R;
/**
 * @paramLabel _
 * @paramLabel from
 * @paramLabel to
 * @paramLabel stoppingOnError
 * @paramLabel into
 */
export function transcode<Input, InputEncoding, OutputEncoding>(param1: Input, from: InputEncoding, to: OutputEncoding, stoppingOnError: Swift.Bool, into: (param0: (OutputEncoding.CodeUnit))=> void): Swift.Bool;
/**
 * @paramLabel first
 * @paramLabel next
 */
export function sequence<T>(first: T, next: (param0: (T))=> T): Swift.UnfoldSequence<T>;
/**
 * @paramLabel state
 * @paramLabel next
 */
export function sequence<T, State>(state: State, next: (param0: (State))=> T): Swift.UnfoldSequence<T, State>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function withVaList<R>(param1: Swift.CVarArg[], param2: (param0: (Swift.CVaListPointer))=> R): R;
/**
 * @paramLabel _
 */
export function getVaList(param1: Swift.CVarArg[]): Swift.CVaListPointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function zip<Sequence1, Sequence2>(param1: Sequence1, param2: Sequence2): Swift.Zip2Sequence<Sequence1, Sequence2>;
/**
 * @paramLabel _
 */
export function any<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>): Swift.Bool;
/**
 * @paramLabel _
 */
export function all<Storage, Storage.Scalar>(param1: Swift.SIMDMask<Storage>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function pointwiseMin<T, T.Scalar>(param1: T, param2: T): T;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function pointwiseMax<T, T.Scalar>(param1: T, param2: T): T;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function pointwiseMin<T, T.Scalar>(param1: T, param2: T): T;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function pointwiseMax<T, T.Scalar>(param1: T, param2: T): T;
/**
 * @paramLabel of
 * @paramLabel _
 */
export function withUnsafeMutableBytes<T, Result>(of: T, param2: (param0: (Swift.UnsafeMutableRawBufferPointer))=> Result): Result;
/**
 * @paramLabel of
 * @paramLabel _
 */
export function withUnsafeBytes<T, Result>(of: T, param2: (param0: (Swift.UnsafeRawBufferPointer))=> Result): Result;
/**
 * @paramLabel of
 * @paramLabel _
 */
export function withUnsafeBytes<T, Result>(of: T, param2: (param0: (Swift.UnsafeRawBufferPointer))=> Result): Result;