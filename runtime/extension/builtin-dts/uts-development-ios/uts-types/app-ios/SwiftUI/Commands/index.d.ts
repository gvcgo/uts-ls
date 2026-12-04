import * as Self from 'Self';

export interface Commands<Self.Body>{
    /**
     * The contents of the command hierarchy.
     */
    body: Self.Body
}