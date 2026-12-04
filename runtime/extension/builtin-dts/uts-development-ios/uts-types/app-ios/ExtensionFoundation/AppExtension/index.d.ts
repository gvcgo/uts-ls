import * as ExtensionFoundation from 'ExtensionFoundation';
import * as Self from 'Self';

export interface AppExtension<Self.Configuration>{
    configuration: Self.Configuration
    constructor<AppExtension>();
}

export namespace AppExtension{
    export function main<AppExtension>(): void;
}