export namespace NWConnection{
    export namespace EstablishmentReport{
        export namespace Resolution{
            /**
             * Sources that may provide DNS responses.
             */
            export enum Source{
                query,
                cache,
                expiredCache,
            }
        }
    }
}