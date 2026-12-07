interface UTSCPP {
  /**
   * @uniPlatform {
   *    "app": {
   *        "android": {
   *           "osVer": "x",
   *           "uniVer": "x",
   *           "unixVer": "x"
   *        },
   *        "ios": {
   *           "osVer": "x",
   *           "uniVer": "x",
   *           "unixVer": "x"
   *        },
   *        "harmony": {
   *           "osVer": "x",
   *           "uniVer": "x",
   *           "unixVer": "x"
   *        }
   *    }
   * }
   */
  propertyAccess<T, K extends keyof T>(obj: T, operator: string, property: K): T[K];
  as: <T, K extends string = string>(
      expr: unknown,
      options?: { dereference?: boolean },
    ) => T
}

declare var UTSCPP: UTSCPP;
declare namespace UTSCPP {
  type Pointer<T> = T
  type Reference<T> = T
  type Value<T> = T
}
