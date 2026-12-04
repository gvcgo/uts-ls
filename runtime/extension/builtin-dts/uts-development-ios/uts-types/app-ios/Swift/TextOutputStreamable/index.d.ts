import * as Swift from 'Swift';

export interface TextOutputStreamable{
    /**
     * @paramLabel to
     */
    write<TextOutputStreamable, Target>(to: Target): void;
}