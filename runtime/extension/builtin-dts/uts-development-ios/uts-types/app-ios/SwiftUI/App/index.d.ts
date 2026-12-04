import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface App<Self.Body>{
    /**
     * The content and behavior of the app.
     */
    body: Self.Body
    /**
     * Creates an instance of the app using the body that you define for its
 
content.
     */
    constructor<App>();
    /**
     * Initializes and runs the app.
     */
}

export namespace App{
    export function main<App>(): void;
}