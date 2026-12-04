/**
 * These constants specify what happens when a line is too long for its frame.
 */
export enum CTLineBreakMode{
    byWordWrapping,
    byCharWrapping,
    byClipping,
    byTruncatingHead,
    byTruncatingTail,
    byTruncatingMiddle,
}