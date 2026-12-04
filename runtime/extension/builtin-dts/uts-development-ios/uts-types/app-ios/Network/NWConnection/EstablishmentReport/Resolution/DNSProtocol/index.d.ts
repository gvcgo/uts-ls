export namespace NWConnection{
    export namespace EstablishmentReport{
        export namespace Resolution{
            /**
             * A set of transport protocols connections use for DNS resolution. 
             */
            export enum DNSProtocol{
                unknown,
                udp,
                tcp,
                tls,
                https,
            }
        }
    }
}