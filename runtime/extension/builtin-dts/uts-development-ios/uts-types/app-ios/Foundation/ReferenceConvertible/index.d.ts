/**
 * A decoration applied to types that are backed by a Foundation reference type.
 */
export interface ReferenceConvertible<ReferenceConvertible, Self.ReferenceType> extends Hashable, Equatable, CustomStringConvertible, CustomDebugStringConvertible{
}