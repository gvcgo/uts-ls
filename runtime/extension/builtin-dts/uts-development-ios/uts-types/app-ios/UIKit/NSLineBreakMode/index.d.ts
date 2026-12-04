/**
 * Constants that specify what happens when a line is too long for a container.
 */
export enum NSLineBreakMode{
    byWordWrapping,
    byCharWrapping,
    byClipping,
    byTruncatingHead,
    byTruncatingTail,
    byTruncatingMiddle,
}