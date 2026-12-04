import * as Swift from 'Swift';

export interface TextOutputStream{
    /**
     * Appends the given string to the stream.
     * @paramLabel _
     */
    write<TextOutputStream>(param1: Swift.String): void;
}