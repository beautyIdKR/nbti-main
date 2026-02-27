
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model NbtiEvent
 * 
 */
export type NbtiEvent = $Result.DefaultSelection<Prisma.$NbtiEventPayload>
/**
 * Model NbtiDailyStat
 * 
 */
export type NbtiDailyStat = $Result.DefaultSelection<Prisma.$NbtiDailyStatPayload>
/**
 * Model NbtiTypeStat
 * 
 */
export type NbtiTypeStat = $Result.DefaultSelection<Prisma.$NbtiTypeStatPayload>
/**
 * Model NbtiHourlyStat
 * 
 */
export type NbtiHourlyStat = $Result.DefaultSelection<Prisma.$NbtiHourlyStatPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more NbtiEvents
 * const nbtiEvents = await prisma.nbtiEvent.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more NbtiEvents
   * const nbtiEvents = await prisma.nbtiEvent.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.nbtiEvent`: Exposes CRUD operations for the **NbtiEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NbtiEvents
    * const nbtiEvents = await prisma.nbtiEvent.findMany()
    * ```
    */
  get nbtiEvent(): Prisma.NbtiEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.nbtiDailyStat`: Exposes CRUD operations for the **NbtiDailyStat** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NbtiDailyStats
    * const nbtiDailyStats = await prisma.nbtiDailyStat.findMany()
    * ```
    */
  get nbtiDailyStat(): Prisma.NbtiDailyStatDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.nbtiTypeStat`: Exposes CRUD operations for the **NbtiTypeStat** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NbtiTypeStats
    * const nbtiTypeStats = await prisma.nbtiTypeStat.findMany()
    * ```
    */
  get nbtiTypeStat(): Prisma.NbtiTypeStatDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.nbtiHourlyStat`: Exposes CRUD operations for the **NbtiHourlyStat** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NbtiHourlyStats
    * const nbtiHourlyStats = await prisma.nbtiHourlyStat.findMany()
    * ```
    */
  get nbtiHourlyStat(): Prisma.NbtiHourlyStatDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.6.0
   * Query Engine version: f676762280b54cd07c770017ed3711ddde35f37a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    NbtiEvent: 'NbtiEvent',
    NbtiDailyStat: 'NbtiDailyStat',
    NbtiTypeStat: 'NbtiTypeStat',
    NbtiHourlyStat: 'NbtiHourlyStat'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "nbtiEvent" | "nbtiDailyStat" | "nbtiTypeStat" | "nbtiHourlyStat"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      NbtiEvent: {
        payload: Prisma.$NbtiEventPayload<ExtArgs>
        fields: Prisma.NbtiEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NbtiEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NbtiEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload>
          }
          findFirst: {
            args: Prisma.NbtiEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NbtiEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload>
          }
          findMany: {
            args: Prisma.NbtiEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload>[]
          }
          create: {
            args: Prisma.NbtiEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload>
          }
          createMany: {
            args: Prisma.NbtiEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NbtiEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload>[]
          }
          delete: {
            args: Prisma.NbtiEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload>
          }
          update: {
            args: Prisma.NbtiEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload>
          }
          deleteMany: {
            args: Prisma.NbtiEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NbtiEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NbtiEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload>[]
          }
          upsert: {
            args: Prisma.NbtiEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiEventPayload>
          }
          aggregate: {
            args: Prisma.NbtiEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNbtiEvent>
          }
          groupBy: {
            args: Prisma.NbtiEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<NbtiEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.NbtiEventCountArgs<ExtArgs>
            result: $Utils.Optional<NbtiEventCountAggregateOutputType> | number
          }
        }
      }
      NbtiDailyStat: {
        payload: Prisma.$NbtiDailyStatPayload<ExtArgs>
        fields: Prisma.NbtiDailyStatFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NbtiDailyStatFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NbtiDailyStatFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload>
          }
          findFirst: {
            args: Prisma.NbtiDailyStatFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NbtiDailyStatFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload>
          }
          findMany: {
            args: Prisma.NbtiDailyStatFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload>[]
          }
          create: {
            args: Prisma.NbtiDailyStatCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload>
          }
          createMany: {
            args: Prisma.NbtiDailyStatCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NbtiDailyStatCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload>[]
          }
          delete: {
            args: Prisma.NbtiDailyStatDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload>
          }
          update: {
            args: Prisma.NbtiDailyStatUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload>
          }
          deleteMany: {
            args: Prisma.NbtiDailyStatDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NbtiDailyStatUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NbtiDailyStatUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload>[]
          }
          upsert: {
            args: Prisma.NbtiDailyStatUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiDailyStatPayload>
          }
          aggregate: {
            args: Prisma.NbtiDailyStatAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNbtiDailyStat>
          }
          groupBy: {
            args: Prisma.NbtiDailyStatGroupByArgs<ExtArgs>
            result: $Utils.Optional<NbtiDailyStatGroupByOutputType>[]
          }
          count: {
            args: Prisma.NbtiDailyStatCountArgs<ExtArgs>
            result: $Utils.Optional<NbtiDailyStatCountAggregateOutputType> | number
          }
        }
      }
      NbtiTypeStat: {
        payload: Prisma.$NbtiTypeStatPayload<ExtArgs>
        fields: Prisma.NbtiTypeStatFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NbtiTypeStatFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NbtiTypeStatFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload>
          }
          findFirst: {
            args: Prisma.NbtiTypeStatFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NbtiTypeStatFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload>
          }
          findMany: {
            args: Prisma.NbtiTypeStatFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload>[]
          }
          create: {
            args: Prisma.NbtiTypeStatCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload>
          }
          createMany: {
            args: Prisma.NbtiTypeStatCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NbtiTypeStatCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload>[]
          }
          delete: {
            args: Prisma.NbtiTypeStatDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload>
          }
          update: {
            args: Prisma.NbtiTypeStatUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload>
          }
          deleteMany: {
            args: Prisma.NbtiTypeStatDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NbtiTypeStatUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NbtiTypeStatUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload>[]
          }
          upsert: {
            args: Prisma.NbtiTypeStatUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiTypeStatPayload>
          }
          aggregate: {
            args: Prisma.NbtiTypeStatAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNbtiTypeStat>
          }
          groupBy: {
            args: Prisma.NbtiTypeStatGroupByArgs<ExtArgs>
            result: $Utils.Optional<NbtiTypeStatGroupByOutputType>[]
          }
          count: {
            args: Prisma.NbtiTypeStatCountArgs<ExtArgs>
            result: $Utils.Optional<NbtiTypeStatCountAggregateOutputType> | number
          }
        }
      }
      NbtiHourlyStat: {
        payload: Prisma.$NbtiHourlyStatPayload<ExtArgs>
        fields: Prisma.NbtiHourlyStatFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NbtiHourlyStatFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NbtiHourlyStatFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload>
          }
          findFirst: {
            args: Prisma.NbtiHourlyStatFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NbtiHourlyStatFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload>
          }
          findMany: {
            args: Prisma.NbtiHourlyStatFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload>[]
          }
          create: {
            args: Prisma.NbtiHourlyStatCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload>
          }
          createMany: {
            args: Prisma.NbtiHourlyStatCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NbtiHourlyStatCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload>[]
          }
          delete: {
            args: Prisma.NbtiHourlyStatDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload>
          }
          update: {
            args: Prisma.NbtiHourlyStatUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload>
          }
          deleteMany: {
            args: Prisma.NbtiHourlyStatDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NbtiHourlyStatUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NbtiHourlyStatUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload>[]
          }
          upsert: {
            args: Prisma.NbtiHourlyStatUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NbtiHourlyStatPayload>
          }
          aggregate: {
            args: Prisma.NbtiHourlyStatAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNbtiHourlyStat>
          }
          groupBy: {
            args: Prisma.NbtiHourlyStatGroupByArgs<ExtArgs>
            result: $Utils.Optional<NbtiHourlyStatGroupByOutputType>[]
          }
          count: {
            args: Prisma.NbtiHourlyStatCountArgs<ExtArgs>
            result: $Utils.Optional<NbtiHourlyStatCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    nbtiEvent?: NbtiEventOmit
    nbtiDailyStat?: NbtiDailyStatOmit
    nbtiTypeStat?: NbtiTypeStatOmit
    nbtiHourlyStat?: NbtiHourlyStatOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */



  /**
   * Models
   */

  /**
   * Model NbtiEvent
   */

  export type AggregateNbtiEvent = {
    _count: NbtiEventCountAggregateOutputType | null
    _avg: NbtiEventAvgAggregateOutputType | null
    _sum: NbtiEventSumAggregateOutputType | null
    _min: NbtiEventMinAggregateOutputType | null
    _max: NbtiEventMaxAggregateOutputType | null
  }

  export type NbtiEventAvgAggregateOutputType = {
    id: number | null
    hourKst: number | null
  }

  export type NbtiEventSumAggregateOutputType = {
    id: bigint | null
    hourKst: number | null
  }

  export type NbtiEventMinAggregateOutputType = {
    id: bigint | null
    eventId: string | null
    event: string | null
    ts: Date | null
    dateKst: Date | null
    hourKst: number | null
  }

  export type NbtiEventMaxAggregateOutputType = {
    id: bigint | null
    eventId: string | null
    event: string | null
    ts: Date | null
    dateKst: Date | null
    hourKst: number | null
  }

  export type NbtiEventCountAggregateOutputType = {
    id: number
    eventId: number
    event: number
    data: number
    ts: number
    dateKst: number
    hourKst: number
    _all: number
  }


  export type NbtiEventAvgAggregateInputType = {
    id?: true
    hourKst?: true
  }

  export type NbtiEventSumAggregateInputType = {
    id?: true
    hourKst?: true
  }

  export type NbtiEventMinAggregateInputType = {
    id?: true
    eventId?: true
    event?: true
    ts?: true
    dateKst?: true
    hourKst?: true
  }

  export type NbtiEventMaxAggregateInputType = {
    id?: true
    eventId?: true
    event?: true
    ts?: true
    dateKst?: true
    hourKst?: true
  }

  export type NbtiEventCountAggregateInputType = {
    id?: true
    eventId?: true
    event?: true
    data?: true
    ts?: true
    dateKst?: true
    hourKst?: true
    _all?: true
  }

  export type NbtiEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NbtiEvent to aggregate.
     */
    where?: NbtiEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiEvents to fetch.
     */
    orderBy?: NbtiEventOrderByWithRelationInput | NbtiEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NbtiEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NbtiEvents
    **/
    _count?: true | NbtiEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NbtiEventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NbtiEventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NbtiEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NbtiEventMaxAggregateInputType
  }

  export type GetNbtiEventAggregateType<T extends NbtiEventAggregateArgs> = {
        [P in keyof T & keyof AggregateNbtiEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNbtiEvent[P]>
      : GetScalarType<T[P], AggregateNbtiEvent[P]>
  }




  export type NbtiEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NbtiEventWhereInput
    orderBy?: NbtiEventOrderByWithAggregationInput | NbtiEventOrderByWithAggregationInput[]
    by: NbtiEventScalarFieldEnum[] | NbtiEventScalarFieldEnum
    having?: NbtiEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NbtiEventCountAggregateInputType | true
    _avg?: NbtiEventAvgAggregateInputType
    _sum?: NbtiEventSumAggregateInputType
    _min?: NbtiEventMinAggregateInputType
    _max?: NbtiEventMaxAggregateInputType
  }

  export type NbtiEventGroupByOutputType = {
    id: bigint
    eventId: string | null
    event: string
    data: JsonValue | null
    ts: Date
    dateKst: Date
    hourKst: number
    _count: NbtiEventCountAggregateOutputType | null
    _avg: NbtiEventAvgAggregateOutputType | null
    _sum: NbtiEventSumAggregateOutputType | null
    _min: NbtiEventMinAggregateOutputType | null
    _max: NbtiEventMaxAggregateOutputType | null
  }

  type GetNbtiEventGroupByPayload<T extends NbtiEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NbtiEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NbtiEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NbtiEventGroupByOutputType[P]>
            : GetScalarType<T[P], NbtiEventGroupByOutputType[P]>
        }
      >
    >


  export type NbtiEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    event?: boolean
    data?: boolean
    ts?: boolean
    dateKst?: boolean
    hourKst?: boolean
  }, ExtArgs["result"]["nbtiEvent"]>

  export type NbtiEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    event?: boolean
    data?: boolean
    ts?: boolean
    dateKst?: boolean
    hourKst?: boolean
  }, ExtArgs["result"]["nbtiEvent"]>

  export type NbtiEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventId?: boolean
    event?: boolean
    data?: boolean
    ts?: boolean
    dateKst?: boolean
    hourKst?: boolean
  }, ExtArgs["result"]["nbtiEvent"]>

  export type NbtiEventSelectScalar = {
    id?: boolean
    eventId?: boolean
    event?: boolean
    data?: boolean
    ts?: boolean
    dateKst?: boolean
    hourKst?: boolean
  }

  export type NbtiEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "eventId" | "event" | "data" | "ts" | "dateKst" | "hourKst", ExtArgs["result"]["nbtiEvent"]>

  export type $NbtiEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NbtiEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      /**
       * 내부 PK (bigserial)
       */
      id: bigint
      /**
       * 중복 전송 방지용(선택) - 프론트에서 uuid를 보내면 유니크로 막을 수 있음
       */
      eventId: string | null
      /**
       * 이벤트 종류: page_view | step1_complete | step2_intro | step2_complete | share_click
       */
      event: string
      /**
       * 부가 데이터 (예: { result: "P3" }, { step: 2 })
       */
      data: Prisma.JsonValue | null
      /**
       * 이벤트 발생 시각 (KST로 보정한 ISO를 넣더라도 timestamptz로 저장)
       */
      ts: Date
      /**
       * KST 기준 날짜 (집계/인덱싱 편의)
       */
      dateKst: Date
      /**
       * KST 기준 hour (0~23)
       */
      hourKst: number
    }, ExtArgs["result"]["nbtiEvent"]>
    composites: {}
  }

  type NbtiEventGetPayload<S extends boolean | null | undefined | NbtiEventDefaultArgs> = $Result.GetResult<Prisma.$NbtiEventPayload, S>

  type NbtiEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NbtiEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NbtiEventCountAggregateInputType | true
    }

  export interface NbtiEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NbtiEvent'], meta: { name: 'NbtiEvent' } }
    /**
     * Find zero or one NbtiEvent that matches the filter.
     * @param {NbtiEventFindUniqueArgs} args - Arguments to find a NbtiEvent
     * @example
     * // Get one NbtiEvent
     * const nbtiEvent = await prisma.nbtiEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NbtiEventFindUniqueArgs>(args: SelectSubset<T, NbtiEventFindUniqueArgs<ExtArgs>>): Prisma__NbtiEventClient<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NbtiEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NbtiEventFindUniqueOrThrowArgs} args - Arguments to find a NbtiEvent
     * @example
     * // Get one NbtiEvent
     * const nbtiEvent = await prisma.nbtiEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NbtiEventFindUniqueOrThrowArgs>(args: SelectSubset<T, NbtiEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NbtiEventClient<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NbtiEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiEventFindFirstArgs} args - Arguments to find a NbtiEvent
     * @example
     * // Get one NbtiEvent
     * const nbtiEvent = await prisma.nbtiEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NbtiEventFindFirstArgs>(args?: SelectSubset<T, NbtiEventFindFirstArgs<ExtArgs>>): Prisma__NbtiEventClient<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NbtiEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiEventFindFirstOrThrowArgs} args - Arguments to find a NbtiEvent
     * @example
     * // Get one NbtiEvent
     * const nbtiEvent = await prisma.nbtiEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NbtiEventFindFirstOrThrowArgs>(args?: SelectSubset<T, NbtiEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__NbtiEventClient<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NbtiEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NbtiEvents
     * const nbtiEvents = await prisma.nbtiEvent.findMany()
     * 
     * // Get first 10 NbtiEvents
     * const nbtiEvents = await prisma.nbtiEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const nbtiEventWithIdOnly = await prisma.nbtiEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NbtiEventFindManyArgs>(args?: SelectSubset<T, NbtiEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NbtiEvent.
     * @param {NbtiEventCreateArgs} args - Arguments to create a NbtiEvent.
     * @example
     * // Create one NbtiEvent
     * const NbtiEvent = await prisma.nbtiEvent.create({
     *   data: {
     *     // ... data to create a NbtiEvent
     *   }
     * })
     * 
     */
    create<T extends NbtiEventCreateArgs>(args: SelectSubset<T, NbtiEventCreateArgs<ExtArgs>>): Prisma__NbtiEventClient<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NbtiEvents.
     * @param {NbtiEventCreateManyArgs} args - Arguments to create many NbtiEvents.
     * @example
     * // Create many NbtiEvents
     * const nbtiEvent = await prisma.nbtiEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NbtiEventCreateManyArgs>(args?: SelectSubset<T, NbtiEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many NbtiEvents and returns the data saved in the database.
     * @param {NbtiEventCreateManyAndReturnArgs} args - Arguments to create many NbtiEvents.
     * @example
     * // Create many NbtiEvents
     * const nbtiEvent = await prisma.nbtiEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many NbtiEvents and only return the `id`
     * const nbtiEventWithIdOnly = await prisma.nbtiEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NbtiEventCreateManyAndReturnArgs>(args?: SelectSubset<T, NbtiEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a NbtiEvent.
     * @param {NbtiEventDeleteArgs} args - Arguments to delete one NbtiEvent.
     * @example
     * // Delete one NbtiEvent
     * const NbtiEvent = await prisma.nbtiEvent.delete({
     *   where: {
     *     // ... filter to delete one NbtiEvent
     *   }
     * })
     * 
     */
    delete<T extends NbtiEventDeleteArgs>(args: SelectSubset<T, NbtiEventDeleteArgs<ExtArgs>>): Prisma__NbtiEventClient<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NbtiEvent.
     * @param {NbtiEventUpdateArgs} args - Arguments to update one NbtiEvent.
     * @example
     * // Update one NbtiEvent
     * const nbtiEvent = await prisma.nbtiEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NbtiEventUpdateArgs>(args: SelectSubset<T, NbtiEventUpdateArgs<ExtArgs>>): Prisma__NbtiEventClient<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NbtiEvents.
     * @param {NbtiEventDeleteManyArgs} args - Arguments to filter NbtiEvents to delete.
     * @example
     * // Delete a few NbtiEvents
     * const { count } = await prisma.nbtiEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NbtiEventDeleteManyArgs>(args?: SelectSubset<T, NbtiEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NbtiEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NbtiEvents
     * const nbtiEvent = await prisma.nbtiEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NbtiEventUpdateManyArgs>(args: SelectSubset<T, NbtiEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NbtiEvents and returns the data updated in the database.
     * @param {NbtiEventUpdateManyAndReturnArgs} args - Arguments to update many NbtiEvents.
     * @example
     * // Update many NbtiEvents
     * const nbtiEvent = await prisma.nbtiEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more NbtiEvents and only return the `id`
     * const nbtiEventWithIdOnly = await prisma.nbtiEvent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends NbtiEventUpdateManyAndReturnArgs>(args: SelectSubset<T, NbtiEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one NbtiEvent.
     * @param {NbtiEventUpsertArgs} args - Arguments to update or create a NbtiEvent.
     * @example
     * // Update or create a NbtiEvent
     * const nbtiEvent = await prisma.nbtiEvent.upsert({
     *   create: {
     *     // ... data to create a NbtiEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NbtiEvent we want to update
     *   }
     * })
     */
    upsert<T extends NbtiEventUpsertArgs>(args: SelectSubset<T, NbtiEventUpsertArgs<ExtArgs>>): Prisma__NbtiEventClient<$Result.GetResult<Prisma.$NbtiEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NbtiEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiEventCountArgs} args - Arguments to filter NbtiEvents to count.
     * @example
     * // Count the number of NbtiEvents
     * const count = await prisma.nbtiEvent.count({
     *   where: {
     *     // ... the filter for the NbtiEvents we want to count
     *   }
     * })
    **/
    count<T extends NbtiEventCountArgs>(
      args?: Subset<T, NbtiEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NbtiEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NbtiEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NbtiEventAggregateArgs>(args: Subset<T, NbtiEventAggregateArgs>): Prisma.PrismaPromise<GetNbtiEventAggregateType<T>>

    /**
     * Group by NbtiEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NbtiEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NbtiEventGroupByArgs['orderBy'] }
        : { orderBy?: NbtiEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NbtiEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNbtiEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NbtiEvent model
   */
  readonly fields: NbtiEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NbtiEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NbtiEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the NbtiEvent model
   */
  interface NbtiEventFieldRefs {
    readonly id: FieldRef<"NbtiEvent", 'BigInt'>
    readonly eventId: FieldRef<"NbtiEvent", 'String'>
    readonly event: FieldRef<"NbtiEvent", 'String'>
    readonly data: FieldRef<"NbtiEvent", 'Json'>
    readonly ts: FieldRef<"NbtiEvent", 'DateTime'>
    readonly dateKst: FieldRef<"NbtiEvent", 'DateTime'>
    readonly hourKst: FieldRef<"NbtiEvent", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * NbtiEvent findUnique
   */
  export type NbtiEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * Filter, which NbtiEvent to fetch.
     */
    where: NbtiEventWhereUniqueInput
  }

  /**
   * NbtiEvent findUniqueOrThrow
   */
  export type NbtiEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * Filter, which NbtiEvent to fetch.
     */
    where: NbtiEventWhereUniqueInput
  }

  /**
   * NbtiEvent findFirst
   */
  export type NbtiEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * Filter, which NbtiEvent to fetch.
     */
    where?: NbtiEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiEvents to fetch.
     */
    orderBy?: NbtiEventOrderByWithRelationInput | NbtiEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NbtiEvents.
     */
    cursor?: NbtiEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NbtiEvents.
     */
    distinct?: NbtiEventScalarFieldEnum | NbtiEventScalarFieldEnum[]
  }

  /**
   * NbtiEvent findFirstOrThrow
   */
  export type NbtiEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * Filter, which NbtiEvent to fetch.
     */
    where?: NbtiEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiEvents to fetch.
     */
    orderBy?: NbtiEventOrderByWithRelationInput | NbtiEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NbtiEvents.
     */
    cursor?: NbtiEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NbtiEvents.
     */
    distinct?: NbtiEventScalarFieldEnum | NbtiEventScalarFieldEnum[]
  }

  /**
   * NbtiEvent findMany
   */
  export type NbtiEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * Filter, which NbtiEvents to fetch.
     */
    where?: NbtiEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiEvents to fetch.
     */
    orderBy?: NbtiEventOrderByWithRelationInput | NbtiEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NbtiEvents.
     */
    cursor?: NbtiEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiEvents.
     */
    skip?: number
    distinct?: NbtiEventScalarFieldEnum | NbtiEventScalarFieldEnum[]
  }

  /**
   * NbtiEvent create
   */
  export type NbtiEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * The data needed to create a NbtiEvent.
     */
    data: XOR<NbtiEventCreateInput, NbtiEventUncheckedCreateInput>
  }

  /**
   * NbtiEvent createMany
   */
  export type NbtiEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NbtiEvents.
     */
    data: NbtiEventCreateManyInput | NbtiEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NbtiEvent createManyAndReturn
   */
  export type NbtiEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * The data used to create many NbtiEvents.
     */
    data: NbtiEventCreateManyInput | NbtiEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NbtiEvent update
   */
  export type NbtiEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * The data needed to update a NbtiEvent.
     */
    data: XOR<NbtiEventUpdateInput, NbtiEventUncheckedUpdateInput>
    /**
     * Choose, which NbtiEvent to update.
     */
    where: NbtiEventWhereUniqueInput
  }

  /**
   * NbtiEvent updateMany
   */
  export type NbtiEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NbtiEvents.
     */
    data: XOR<NbtiEventUpdateManyMutationInput, NbtiEventUncheckedUpdateManyInput>
    /**
     * Filter which NbtiEvents to update
     */
    where?: NbtiEventWhereInput
    /**
     * Limit how many NbtiEvents to update.
     */
    limit?: number
  }

  /**
   * NbtiEvent updateManyAndReturn
   */
  export type NbtiEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * The data used to update NbtiEvents.
     */
    data: XOR<NbtiEventUpdateManyMutationInput, NbtiEventUncheckedUpdateManyInput>
    /**
     * Filter which NbtiEvents to update
     */
    where?: NbtiEventWhereInput
    /**
     * Limit how many NbtiEvents to update.
     */
    limit?: number
  }

  /**
   * NbtiEvent upsert
   */
  export type NbtiEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * The filter to search for the NbtiEvent to update in case it exists.
     */
    where: NbtiEventWhereUniqueInput
    /**
     * In case the NbtiEvent found by the `where` argument doesn't exist, create a new NbtiEvent with this data.
     */
    create: XOR<NbtiEventCreateInput, NbtiEventUncheckedCreateInput>
    /**
     * In case the NbtiEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NbtiEventUpdateInput, NbtiEventUncheckedUpdateInput>
  }

  /**
   * NbtiEvent delete
   */
  export type NbtiEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
    /**
     * Filter which NbtiEvent to delete.
     */
    where: NbtiEventWhereUniqueInput
  }

  /**
   * NbtiEvent deleteMany
   */
  export type NbtiEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NbtiEvents to delete
     */
    where?: NbtiEventWhereInput
    /**
     * Limit how many NbtiEvents to delete.
     */
    limit?: number
  }

  /**
   * NbtiEvent without action
   */
  export type NbtiEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiEvent
     */
    select?: NbtiEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiEvent
     */
    omit?: NbtiEventOmit<ExtArgs> | null
  }


  /**
   * Model NbtiDailyStat
   */

  export type AggregateNbtiDailyStat = {
    _count: NbtiDailyStatCountAggregateOutputType | null
    _avg: NbtiDailyStatAvgAggregateOutputType | null
    _sum: NbtiDailyStatSumAggregateOutputType | null
    _min: NbtiDailyStatMinAggregateOutputType | null
    _max: NbtiDailyStatMaxAggregateOutputType | null
  }

  export type NbtiDailyStatAvgAggregateOutputType = {
    pageViews: number | null
    step1Complete: number | null
    step2Intro: number | null
    step2Complete: number | null
    shareClick: number | null
  }

  export type NbtiDailyStatSumAggregateOutputType = {
    pageViews: number | null
    step1Complete: number | null
    step2Intro: number | null
    step2Complete: number | null
    shareClick: number | null
  }

  export type NbtiDailyStatMinAggregateOutputType = {
    dateKst: Date | null
    pageViews: number | null
    step1Complete: number | null
    step2Intro: number | null
    step2Complete: number | null
    shareClick: number | null
    updatedAt: Date | null
  }

  export type NbtiDailyStatMaxAggregateOutputType = {
    dateKst: Date | null
    pageViews: number | null
    step1Complete: number | null
    step2Intro: number | null
    step2Complete: number | null
    shareClick: number | null
    updatedAt: Date | null
  }

  export type NbtiDailyStatCountAggregateOutputType = {
    dateKst: number
    pageViews: number
    step1Complete: number
    step2Intro: number
    step2Complete: number
    shareClick: number
    updatedAt: number
    _all: number
  }


  export type NbtiDailyStatAvgAggregateInputType = {
    pageViews?: true
    step1Complete?: true
    step2Intro?: true
    step2Complete?: true
    shareClick?: true
  }

  export type NbtiDailyStatSumAggregateInputType = {
    pageViews?: true
    step1Complete?: true
    step2Intro?: true
    step2Complete?: true
    shareClick?: true
  }

  export type NbtiDailyStatMinAggregateInputType = {
    dateKst?: true
    pageViews?: true
    step1Complete?: true
    step2Intro?: true
    step2Complete?: true
    shareClick?: true
    updatedAt?: true
  }

  export type NbtiDailyStatMaxAggregateInputType = {
    dateKst?: true
    pageViews?: true
    step1Complete?: true
    step2Intro?: true
    step2Complete?: true
    shareClick?: true
    updatedAt?: true
  }

  export type NbtiDailyStatCountAggregateInputType = {
    dateKst?: true
    pageViews?: true
    step1Complete?: true
    step2Intro?: true
    step2Complete?: true
    shareClick?: true
    updatedAt?: true
    _all?: true
  }

  export type NbtiDailyStatAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NbtiDailyStat to aggregate.
     */
    where?: NbtiDailyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiDailyStats to fetch.
     */
    orderBy?: NbtiDailyStatOrderByWithRelationInput | NbtiDailyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NbtiDailyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiDailyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiDailyStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NbtiDailyStats
    **/
    _count?: true | NbtiDailyStatCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NbtiDailyStatAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NbtiDailyStatSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NbtiDailyStatMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NbtiDailyStatMaxAggregateInputType
  }

  export type GetNbtiDailyStatAggregateType<T extends NbtiDailyStatAggregateArgs> = {
        [P in keyof T & keyof AggregateNbtiDailyStat]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNbtiDailyStat[P]>
      : GetScalarType<T[P], AggregateNbtiDailyStat[P]>
  }




  export type NbtiDailyStatGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NbtiDailyStatWhereInput
    orderBy?: NbtiDailyStatOrderByWithAggregationInput | NbtiDailyStatOrderByWithAggregationInput[]
    by: NbtiDailyStatScalarFieldEnum[] | NbtiDailyStatScalarFieldEnum
    having?: NbtiDailyStatScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NbtiDailyStatCountAggregateInputType | true
    _avg?: NbtiDailyStatAvgAggregateInputType
    _sum?: NbtiDailyStatSumAggregateInputType
    _min?: NbtiDailyStatMinAggregateInputType
    _max?: NbtiDailyStatMaxAggregateInputType
  }

  export type NbtiDailyStatGroupByOutputType = {
    dateKst: Date
    pageViews: number
    step1Complete: number
    step2Intro: number
    step2Complete: number
    shareClick: number
    updatedAt: Date
    _count: NbtiDailyStatCountAggregateOutputType | null
    _avg: NbtiDailyStatAvgAggregateOutputType | null
    _sum: NbtiDailyStatSumAggregateOutputType | null
    _min: NbtiDailyStatMinAggregateOutputType | null
    _max: NbtiDailyStatMaxAggregateOutputType | null
  }

  type GetNbtiDailyStatGroupByPayload<T extends NbtiDailyStatGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NbtiDailyStatGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NbtiDailyStatGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NbtiDailyStatGroupByOutputType[P]>
            : GetScalarType<T[P], NbtiDailyStatGroupByOutputType[P]>
        }
      >
    >


  export type NbtiDailyStatSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    dateKst?: boolean
    pageViews?: boolean
    step1Complete?: boolean
    step2Intro?: boolean
    step2Complete?: boolean
    shareClick?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["nbtiDailyStat"]>

  export type NbtiDailyStatSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    dateKst?: boolean
    pageViews?: boolean
    step1Complete?: boolean
    step2Intro?: boolean
    step2Complete?: boolean
    shareClick?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["nbtiDailyStat"]>

  export type NbtiDailyStatSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    dateKst?: boolean
    pageViews?: boolean
    step1Complete?: boolean
    step2Intro?: boolean
    step2Complete?: boolean
    shareClick?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["nbtiDailyStat"]>

  export type NbtiDailyStatSelectScalar = {
    dateKst?: boolean
    pageViews?: boolean
    step1Complete?: boolean
    step2Intro?: boolean
    step2Complete?: boolean
    shareClick?: boolean
    updatedAt?: boolean
  }

  export type NbtiDailyStatOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"dateKst" | "pageViews" | "step1Complete" | "step2Intro" | "step2Complete" | "shareClick" | "updatedAt", ExtArgs["result"]["nbtiDailyStat"]>

  export type $NbtiDailyStatPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NbtiDailyStat"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      /**
       * KST 기준 날짜
       */
      dateKst: Date
      pageViews: number
      step1Complete: number
      step2Intro: number
      step2Complete: number
      shareClick: number
      updatedAt: Date
    }, ExtArgs["result"]["nbtiDailyStat"]>
    composites: {}
  }

  type NbtiDailyStatGetPayload<S extends boolean | null | undefined | NbtiDailyStatDefaultArgs> = $Result.GetResult<Prisma.$NbtiDailyStatPayload, S>

  type NbtiDailyStatCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NbtiDailyStatFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NbtiDailyStatCountAggregateInputType | true
    }

  export interface NbtiDailyStatDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NbtiDailyStat'], meta: { name: 'NbtiDailyStat' } }
    /**
     * Find zero or one NbtiDailyStat that matches the filter.
     * @param {NbtiDailyStatFindUniqueArgs} args - Arguments to find a NbtiDailyStat
     * @example
     * // Get one NbtiDailyStat
     * const nbtiDailyStat = await prisma.nbtiDailyStat.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NbtiDailyStatFindUniqueArgs>(args: SelectSubset<T, NbtiDailyStatFindUniqueArgs<ExtArgs>>): Prisma__NbtiDailyStatClient<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NbtiDailyStat that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NbtiDailyStatFindUniqueOrThrowArgs} args - Arguments to find a NbtiDailyStat
     * @example
     * // Get one NbtiDailyStat
     * const nbtiDailyStat = await prisma.nbtiDailyStat.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NbtiDailyStatFindUniqueOrThrowArgs>(args: SelectSubset<T, NbtiDailyStatFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NbtiDailyStatClient<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NbtiDailyStat that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiDailyStatFindFirstArgs} args - Arguments to find a NbtiDailyStat
     * @example
     * // Get one NbtiDailyStat
     * const nbtiDailyStat = await prisma.nbtiDailyStat.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NbtiDailyStatFindFirstArgs>(args?: SelectSubset<T, NbtiDailyStatFindFirstArgs<ExtArgs>>): Prisma__NbtiDailyStatClient<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NbtiDailyStat that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiDailyStatFindFirstOrThrowArgs} args - Arguments to find a NbtiDailyStat
     * @example
     * // Get one NbtiDailyStat
     * const nbtiDailyStat = await prisma.nbtiDailyStat.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NbtiDailyStatFindFirstOrThrowArgs>(args?: SelectSubset<T, NbtiDailyStatFindFirstOrThrowArgs<ExtArgs>>): Prisma__NbtiDailyStatClient<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NbtiDailyStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiDailyStatFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NbtiDailyStats
     * const nbtiDailyStats = await prisma.nbtiDailyStat.findMany()
     * 
     * // Get first 10 NbtiDailyStats
     * const nbtiDailyStats = await prisma.nbtiDailyStat.findMany({ take: 10 })
     * 
     * // Only select the `dateKst`
     * const nbtiDailyStatWithDateKstOnly = await prisma.nbtiDailyStat.findMany({ select: { dateKst: true } })
     * 
     */
    findMany<T extends NbtiDailyStatFindManyArgs>(args?: SelectSubset<T, NbtiDailyStatFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NbtiDailyStat.
     * @param {NbtiDailyStatCreateArgs} args - Arguments to create a NbtiDailyStat.
     * @example
     * // Create one NbtiDailyStat
     * const NbtiDailyStat = await prisma.nbtiDailyStat.create({
     *   data: {
     *     // ... data to create a NbtiDailyStat
     *   }
     * })
     * 
     */
    create<T extends NbtiDailyStatCreateArgs>(args: SelectSubset<T, NbtiDailyStatCreateArgs<ExtArgs>>): Prisma__NbtiDailyStatClient<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NbtiDailyStats.
     * @param {NbtiDailyStatCreateManyArgs} args - Arguments to create many NbtiDailyStats.
     * @example
     * // Create many NbtiDailyStats
     * const nbtiDailyStat = await prisma.nbtiDailyStat.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NbtiDailyStatCreateManyArgs>(args?: SelectSubset<T, NbtiDailyStatCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many NbtiDailyStats and returns the data saved in the database.
     * @param {NbtiDailyStatCreateManyAndReturnArgs} args - Arguments to create many NbtiDailyStats.
     * @example
     * // Create many NbtiDailyStats
     * const nbtiDailyStat = await prisma.nbtiDailyStat.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many NbtiDailyStats and only return the `dateKst`
     * const nbtiDailyStatWithDateKstOnly = await prisma.nbtiDailyStat.createManyAndReturn({
     *   select: { dateKst: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NbtiDailyStatCreateManyAndReturnArgs>(args?: SelectSubset<T, NbtiDailyStatCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a NbtiDailyStat.
     * @param {NbtiDailyStatDeleteArgs} args - Arguments to delete one NbtiDailyStat.
     * @example
     * // Delete one NbtiDailyStat
     * const NbtiDailyStat = await prisma.nbtiDailyStat.delete({
     *   where: {
     *     // ... filter to delete one NbtiDailyStat
     *   }
     * })
     * 
     */
    delete<T extends NbtiDailyStatDeleteArgs>(args: SelectSubset<T, NbtiDailyStatDeleteArgs<ExtArgs>>): Prisma__NbtiDailyStatClient<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NbtiDailyStat.
     * @param {NbtiDailyStatUpdateArgs} args - Arguments to update one NbtiDailyStat.
     * @example
     * // Update one NbtiDailyStat
     * const nbtiDailyStat = await prisma.nbtiDailyStat.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NbtiDailyStatUpdateArgs>(args: SelectSubset<T, NbtiDailyStatUpdateArgs<ExtArgs>>): Prisma__NbtiDailyStatClient<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NbtiDailyStats.
     * @param {NbtiDailyStatDeleteManyArgs} args - Arguments to filter NbtiDailyStats to delete.
     * @example
     * // Delete a few NbtiDailyStats
     * const { count } = await prisma.nbtiDailyStat.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NbtiDailyStatDeleteManyArgs>(args?: SelectSubset<T, NbtiDailyStatDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NbtiDailyStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiDailyStatUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NbtiDailyStats
     * const nbtiDailyStat = await prisma.nbtiDailyStat.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NbtiDailyStatUpdateManyArgs>(args: SelectSubset<T, NbtiDailyStatUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NbtiDailyStats and returns the data updated in the database.
     * @param {NbtiDailyStatUpdateManyAndReturnArgs} args - Arguments to update many NbtiDailyStats.
     * @example
     * // Update many NbtiDailyStats
     * const nbtiDailyStat = await prisma.nbtiDailyStat.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more NbtiDailyStats and only return the `dateKst`
     * const nbtiDailyStatWithDateKstOnly = await prisma.nbtiDailyStat.updateManyAndReturn({
     *   select: { dateKst: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends NbtiDailyStatUpdateManyAndReturnArgs>(args: SelectSubset<T, NbtiDailyStatUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one NbtiDailyStat.
     * @param {NbtiDailyStatUpsertArgs} args - Arguments to update or create a NbtiDailyStat.
     * @example
     * // Update or create a NbtiDailyStat
     * const nbtiDailyStat = await prisma.nbtiDailyStat.upsert({
     *   create: {
     *     // ... data to create a NbtiDailyStat
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NbtiDailyStat we want to update
     *   }
     * })
     */
    upsert<T extends NbtiDailyStatUpsertArgs>(args: SelectSubset<T, NbtiDailyStatUpsertArgs<ExtArgs>>): Prisma__NbtiDailyStatClient<$Result.GetResult<Prisma.$NbtiDailyStatPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NbtiDailyStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiDailyStatCountArgs} args - Arguments to filter NbtiDailyStats to count.
     * @example
     * // Count the number of NbtiDailyStats
     * const count = await prisma.nbtiDailyStat.count({
     *   where: {
     *     // ... the filter for the NbtiDailyStats we want to count
     *   }
     * })
    **/
    count<T extends NbtiDailyStatCountArgs>(
      args?: Subset<T, NbtiDailyStatCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NbtiDailyStatCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NbtiDailyStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiDailyStatAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NbtiDailyStatAggregateArgs>(args: Subset<T, NbtiDailyStatAggregateArgs>): Prisma.PrismaPromise<GetNbtiDailyStatAggregateType<T>>

    /**
     * Group by NbtiDailyStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiDailyStatGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NbtiDailyStatGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NbtiDailyStatGroupByArgs['orderBy'] }
        : { orderBy?: NbtiDailyStatGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NbtiDailyStatGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNbtiDailyStatGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NbtiDailyStat model
   */
  readonly fields: NbtiDailyStatFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NbtiDailyStat.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NbtiDailyStatClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the NbtiDailyStat model
   */
  interface NbtiDailyStatFieldRefs {
    readonly dateKst: FieldRef<"NbtiDailyStat", 'DateTime'>
    readonly pageViews: FieldRef<"NbtiDailyStat", 'Int'>
    readonly step1Complete: FieldRef<"NbtiDailyStat", 'Int'>
    readonly step2Intro: FieldRef<"NbtiDailyStat", 'Int'>
    readonly step2Complete: FieldRef<"NbtiDailyStat", 'Int'>
    readonly shareClick: FieldRef<"NbtiDailyStat", 'Int'>
    readonly updatedAt: FieldRef<"NbtiDailyStat", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * NbtiDailyStat findUnique
   */
  export type NbtiDailyStatFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiDailyStat to fetch.
     */
    where: NbtiDailyStatWhereUniqueInput
  }

  /**
   * NbtiDailyStat findUniqueOrThrow
   */
  export type NbtiDailyStatFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiDailyStat to fetch.
     */
    where: NbtiDailyStatWhereUniqueInput
  }

  /**
   * NbtiDailyStat findFirst
   */
  export type NbtiDailyStatFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiDailyStat to fetch.
     */
    where?: NbtiDailyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiDailyStats to fetch.
     */
    orderBy?: NbtiDailyStatOrderByWithRelationInput | NbtiDailyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NbtiDailyStats.
     */
    cursor?: NbtiDailyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiDailyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiDailyStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NbtiDailyStats.
     */
    distinct?: NbtiDailyStatScalarFieldEnum | NbtiDailyStatScalarFieldEnum[]
  }

  /**
   * NbtiDailyStat findFirstOrThrow
   */
  export type NbtiDailyStatFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiDailyStat to fetch.
     */
    where?: NbtiDailyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiDailyStats to fetch.
     */
    orderBy?: NbtiDailyStatOrderByWithRelationInput | NbtiDailyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NbtiDailyStats.
     */
    cursor?: NbtiDailyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiDailyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiDailyStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NbtiDailyStats.
     */
    distinct?: NbtiDailyStatScalarFieldEnum | NbtiDailyStatScalarFieldEnum[]
  }

  /**
   * NbtiDailyStat findMany
   */
  export type NbtiDailyStatFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiDailyStats to fetch.
     */
    where?: NbtiDailyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiDailyStats to fetch.
     */
    orderBy?: NbtiDailyStatOrderByWithRelationInput | NbtiDailyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NbtiDailyStats.
     */
    cursor?: NbtiDailyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiDailyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiDailyStats.
     */
    skip?: number
    distinct?: NbtiDailyStatScalarFieldEnum | NbtiDailyStatScalarFieldEnum[]
  }

  /**
   * NbtiDailyStat create
   */
  export type NbtiDailyStatCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * The data needed to create a NbtiDailyStat.
     */
    data: XOR<NbtiDailyStatCreateInput, NbtiDailyStatUncheckedCreateInput>
  }

  /**
   * NbtiDailyStat createMany
   */
  export type NbtiDailyStatCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NbtiDailyStats.
     */
    data: NbtiDailyStatCreateManyInput | NbtiDailyStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NbtiDailyStat createManyAndReturn
   */
  export type NbtiDailyStatCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * The data used to create many NbtiDailyStats.
     */
    data: NbtiDailyStatCreateManyInput | NbtiDailyStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NbtiDailyStat update
   */
  export type NbtiDailyStatUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * The data needed to update a NbtiDailyStat.
     */
    data: XOR<NbtiDailyStatUpdateInput, NbtiDailyStatUncheckedUpdateInput>
    /**
     * Choose, which NbtiDailyStat to update.
     */
    where: NbtiDailyStatWhereUniqueInput
  }

  /**
   * NbtiDailyStat updateMany
   */
  export type NbtiDailyStatUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NbtiDailyStats.
     */
    data: XOR<NbtiDailyStatUpdateManyMutationInput, NbtiDailyStatUncheckedUpdateManyInput>
    /**
     * Filter which NbtiDailyStats to update
     */
    where?: NbtiDailyStatWhereInput
    /**
     * Limit how many NbtiDailyStats to update.
     */
    limit?: number
  }

  /**
   * NbtiDailyStat updateManyAndReturn
   */
  export type NbtiDailyStatUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * The data used to update NbtiDailyStats.
     */
    data: XOR<NbtiDailyStatUpdateManyMutationInput, NbtiDailyStatUncheckedUpdateManyInput>
    /**
     * Filter which NbtiDailyStats to update
     */
    where?: NbtiDailyStatWhereInput
    /**
     * Limit how many NbtiDailyStats to update.
     */
    limit?: number
  }

  /**
   * NbtiDailyStat upsert
   */
  export type NbtiDailyStatUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * The filter to search for the NbtiDailyStat to update in case it exists.
     */
    where: NbtiDailyStatWhereUniqueInput
    /**
     * In case the NbtiDailyStat found by the `where` argument doesn't exist, create a new NbtiDailyStat with this data.
     */
    create: XOR<NbtiDailyStatCreateInput, NbtiDailyStatUncheckedCreateInput>
    /**
     * In case the NbtiDailyStat was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NbtiDailyStatUpdateInput, NbtiDailyStatUncheckedUpdateInput>
  }

  /**
   * NbtiDailyStat delete
   */
  export type NbtiDailyStatDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
    /**
     * Filter which NbtiDailyStat to delete.
     */
    where: NbtiDailyStatWhereUniqueInput
  }

  /**
   * NbtiDailyStat deleteMany
   */
  export type NbtiDailyStatDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NbtiDailyStats to delete
     */
    where?: NbtiDailyStatWhereInput
    /**
     * Limit how many NbtiDailyStats to delete.
     */
    limit?: number
  }

  /**
   * NbtiDailyStat without action
   */
  export type NbtiDailyStatDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiDailyStat
     */
    select?: NbtiDailyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiDailyStat
     */
    omit?: NbtiDailyStatOmit<ExtArgs> | null
  }


  /**
   * Model NbtiTypeStat
   */

  export type AggregateNbtiTypeStat = {
    _count: NbtiTypeStatCountAggregateOutputType | null
    _avg: NbtiTypeStatAvgAggregateOutputType | null
    _sum: NbtiTypeStatSumAggregateOutputType | null
    _min: NbtiTypeStatMinAggregateOutputType | null
    _max: NbtiTypeStatMaxAggregateOutputType | null
  }

  export type NbtiTypeStatAvgAggregateOutputType = {
    step: number | null
    count: number | null
  }

  export type NbtiTypeStatSumAggregateOutputType = {
    step: number | null
    count: number | null
  }

  export type NbtiTypeStatMinAggregateOutputType = {
    dateKst: Date | null
    step: number | null
    resultCode: string | null
    count: number | null
    updatedAt: Date | null
  }

  export type NbtiTypeStatMaxAggregateOutputType = {
    dateKst: Date | null
    step: number | null
    resultCode: string | null
    count: number | null
    updatedAt: Date | null
  }

  export type NbtiTypeStatCountAggregateOutputType = {
    dateKst: number
    step: number
    resultCode: number
    count: number
    updatedAt: number
    _all: number
  }


  export type NbtiTypeStatAvgAggregateInputType = {
    step?: true
    count?: true
  }

  export type NbtiTypeStatSumAggregateInputType = {
    step?: true
    count?: true
  }

  export type NbtiTypeStatMinAggregateInputType = {
    dateKst?: true
    step?: true
    resultCode?: true
    count?: true
    updatedAt?: true
  }

  export type NbtiTypeStatMaxAggregateInputType = {
    dateKst?: true
    step?: true
    resultCode?: true
    count?: true
    updatedAt?: true
  }

  export type NbtiTypeStatCountAggregateInputType = {
    dateKst?: true
    step?: true
    resultCode?: true
    count?: true
    updatedAt?: true
    _all?: true
  }

  export type NbtiTypeStatAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NbtiTypeStat to aggregate.
     */
    where?: NbtiTypeStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiTypeStats to fetch.
     */
    orderBy?: NbtiTypeStatOrderByWithRelationInput | NbtiTypeStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NbtiTypeStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiTypeStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiTypeStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NbtiTypeStats
    **/
    _count?: true | NbtiTypeStatCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NbtiTypeStatAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NbtiTypeStatSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NbtiTypeStatMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NbtiTypeStatMaxAggregateInputType
  }

  export type GetNbtiTypeStatAggregateType<T extends NbtiTypeStatAggregateArgs> = {
        [P in keyof T & keyof AggregateNbtiTypeStat]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNbtiTypeStat[P]>
      : GetScalarType<T[P], AggregateNbtiTypeStat[P]>
  }




  export type NbtiTypeStatGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NbtiTypeStatWhereInput
    orderBy?: NbtiTypeStatOrderByWithAggregationInput | NbtiTypeStatOrderByWithAggregationInput[]
    by: NbtiTypeStatScalarFieldEnum[] | NbtiTypeStatScalarFieldEnum
    having?: NbtiTypeStatScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NbtiTypeStatCountAggregateInputType | true
    _avg?: NbtiTypeStatAvgAggregateInputType
    _sum?: NbtiTypeStatSumAggregateInputType
    _min?: NbtiTypeStatMinAggregateInputType
    _max?: NbtiTypeStatMaxAggregateInputType
  }

  export type NbtiTypeStatGroupByOutputType = {
    dateKst: Date
    step: number
    resultCode: string
    count: number
    updatedAt: Date
    _count: NbtiTypeStatCountAggregateOutputType | null
    _avg: NbtiTypeStatAvgAggregateOutputType | null
    _sum: NbtiTypeStatSumAggregateOutputType | null
    _min: NbtiTypeStatMinAggregateOutputType | null
    _max: NbtiTypeStatMaxAggregateOutputType | null
  }

  type GetNbtiTypeStatGroupByPayload<T extends NbtiTypeStatGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NbtiTypeStatGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NbtiTypeStatGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NbtiTypeStatGroupByOutputType[P]>
            : GetScalarType<T[P], NbtiTypeStatGroupByOutputType[P]>
        }
      >
    >


  export type NbtiTypeStatSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    dateKst?: boolean
    step?: boolean
    resultCode?: boolean
    count?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["nbtiTypeStat"]>

  export type NbtiTypeStatSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    dateKst?: boolean
    step?: boolean
    resultCode?: boolean
    count?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["nbtiTypeStat"]>

  export type NbtiTypeStatSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    dateKst?: boolean
    step?: boolean
    resultCode?: boolean
    count?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["nbtiTypeStat"]>

  export type NbtiTypeStatSelectScalar = {
    dateKst?: boolean
    step?: boolean
    resultCode?: boolean
    count?: boolean
    updatedAt?: boolean
  }

  export type NbtiTypeStatOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"dateKst" | "step" | "resultCode" | "count" | "updatedAt", ExtArgs["result"]["nbtiTypeStat"]>

  export type $NbtiTypeStatPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NbtiTypeStat"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      dateKst: Date
      /**
       * 1 or 2 (step1/step2)
       */
      step: number
      /**
       * step1: P1~P6, step2: D-A/D-B/D-C
       */
      resultCode: string
      count: number
      updatedAt: Date
    }, ExtArgs["result"]["nbtiTypeStat"]>
    composites: {}
  }

  type NbtiTypeStatGetPayload<S extends boolean | null | undefined | NbtiTypeStatDefaultArgs> = $Result.GetResult<Prisma.$NbtiTypeStatPayload, S>

  type NbtiTypeStatCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NbtiTypeStatFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NbtiTypeStatCountAggregateInputType | true
    }

  export interface NbtiTypeStatDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NbtiTypeStat'], meta: { name: 'NbtiTypeStat' } }
    /**
     * Find zero or one NbtiTypeStat that matches the filter.
     * @param {NbtiTypeStatFindUniqueArgs} args - Arguments to find a NbtiTypeStat
     * @example
     * // Get one NbtiTypeStat
     * const nbtiTypeStat = await prisma.nbtiTypeStat.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NbtiTypeStatFindUniqueArgs>(args: SelectSubset<T, NbtiTypeStatFindUniqueArgs<ExtArgs>>): Prisma__NbtiTypeStatClient<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NbtiTypeStat that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NbtiTypeStatFindUniqueOrThrowArgs} args - Arguments to find a NbtiTypeStat
     * @example
     * // Get one NbtiTypeStat
     * const nbtiTypeStat = await prisma.nbtiTypeStat.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NbtiTypeStatFindUniqueOrThrowArgs>(args: SelectSubset<T, NbtiTypeStatFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NbtiTypeStatClient<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NbtiTypeStat that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiTypeStatFindFirstArgs} args - Arguments to find a NbtiTypeStat
     * @example
     * // Get one NbtiTypeStat
     * const nbtiTypeStat = await prisma.nbtiTypeStat.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NbtiTypeStatFindFirstArgs>(args?: SelectSubset<T, NbtiTypeStatFindFirstArgs<ExtArgs>>): Prisma__NbtiTypeStatClient<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NbtiTypeStat that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiTypeStatFindFirstOrThrowArgs} args - Arguments to find a NbtiTypeStat
     * @example
     * // Get one NbtiTypeStat
     * const nbtiTypeStat = await prisma.nbtiTypeStat.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NbtiTypeStatFindFirstOrThrowArgs>(args?: SelectSubset<T, NbtiTypeStatFindFirstOrThrowArgs<ExtArgs>>): Prisma__NbtiTypeStatClient<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NbtiTypeStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiTypeStatFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NbtiTypeStats
     * const nbtiTypeStats = await prisma.nbtiTypeStat.findMany()
     * 
     * // Get first 10 NbtiTypeStats
     * const nbtiTypeStats = await prisma.nbtiTypeStat.findMany({ take: 10 })
     * 
     * // Only select the `dateKst`
     * const nbtiTypeStatWithDateKstOnly = await prisma.nbtiTypeStat.findMany({ select: { dateKst: true } })
     * 
     */
    findMany<T extends NbtiTypeStatFindManyArgs>(args?: SelectSubset<T, NbtiTypeStatFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NbtiTypeStat.
     * @param {NbtiTypeStatCreateArgs} args - Arguments to create a NbtiTypeStat.
     * @example
     * // Create one NbtiTypeStat
     * const NbtiTypeStat = await prisma.nbtiTypeStat.create({
     *   data: {
     *     // ... data to create a NbtiTypeStat
     *   }
     * })
     * 
     */
    create<T extends NbtiTypeStatCreateArgs>(args: SelectSubset<T, NbtiTypeStatCreateArgs<ExtArgs>>): Prisma__NbtiTypeStatClient<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NbtiTypeStats.
     * @param {NbtiTypeStatCreateManyArgs} args - Arguments to create many NbtiTypeStats.
     * @example
     * // Create many NbtiTypeStats
     * const nbtiTypeStat = await prisma.nbtiTypeStat.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NbtiTypeStatCreateManyArgs>(args?: SelectSubset<T, NbtiTypeStatCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many NbtiTypeStats and returns the data saved in the database.
     * @param {NbtiTypeStatCreateManyAndReturnArgs} args - Arguments to create many NbtiTypeStats.
     * @example
     * // Create many NbtiTypeStats
     * const nbtiTypeStat = await prisma.nbtiTypeStat.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many NbtiTypeStats and only return the `dateKst`
     * const nbtiTypeStatWithDateKstOnly = await prisma.nbtiTypeStat.createManyAndReturn({
     *   select: { dateKst: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NbtiTypeStatCreateManyAndReturnArgs>(args?: SelectSubset<T, NbtiTypeStatCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a NbtiTypeStat.
     * @param {NbtiTypeStatDeleteArgs} args - Arguments to delete one NbtiTypeStat.
     * @example
     * // Delete one NbtiTypeStat
     * const NbtiTypeStat = await prisma.nbtiTypeStat.delete({
     *   where: {
     *     // ... filter to delete one NbtiTypeStat
     *   }
     * })
     * 
     */
    delete<T extends NbtiTypeStatDeleteArgs>(args: SelectSubset<T, NbtiTypeStatDeleteArgs<ExtArgs>>): Prisma__NbtiTypeStatClient<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NbtiTypeStat.
     * @param {NbtiTypeStatUpdateArgs} args - Arguments to update one NbtiTypeStat.
     * @example
     * // Update one NbtiTypeStat
     * const nbtiTypeStat = await prisma.nbtiTypeStat.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NbtiTypeStatUpdateArgs>(args: SelectSubset<T, NbtiTypeStatUpdateArgs<ExtArgs>>): Prisma__NbtiTypeStatClient<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NbtiTypeStats.
     * @param {NbtiTypeStatDeleteManyArgs} args - Arguments to filter NbtiTypeStats to delete.
     * @example
     * // Delete a few NbtiTypeStats
     * const { count } = await prisma.nbtiTypeStat.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NbtiTypeStatDeleteManyArgs>(args?: SelectSubset<T, NbtiTypeStatDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NbtiTypeStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiTypeStatUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NbtiTypeStats
     * const nbtiTypeStat = await prisma.nbtiTypeStat.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NbtiTypeStatUpdateManyArgs>(args: SelectSubset<T, NbtiTypeStatUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NbtiTypeStats and returns the data updated in the database.
     * @param {NbtiTypeStatUpdateManyAndReturnArgs} args - Arguments to update many NbtiTypeStats.
     * @example
     * // Update many NbtiTypeStats
     * const nbtiTypeStat = await prisma.nbtiTypeStat.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more NbtiTypeStats and only return the `dateKst`
     * const nbtiTypeStatWithDateKstOnly = await prisma.nbtiTypeStat.updateManyAndReturn({
     *   select: { dateKst: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends NbtiTypeStatUpdateManyAndReturnArgs>(args: SelectSubset<T, NbtiTypeStatUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one NbtiTypeStat.
     * @param {NbtiTypeStatUpsertArgs} args - Arguments to update or create a NbtiTypeStat.
     * @example
     * // Update or create a NbtiTypeStat
     * const nbtiTypeStat = await prisma.nbtiTypeStat.upsert({
     *   create: {
     *     // ... data to create a NbtiTypeStat
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NbtiTypeStat we want to update
     *   }
     * })
     */
    upsert<T extends NbtiTypeStatUpsertArgs>(args: SelectSubset<T, NbtiTypeStatUpsertArgs<ExtArgs>>): Prisma__NbtiTypeStatClient<$Result.GetResult<Prisma.$NbtiTypeStatPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NbtiTypeStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiTypeStatCountArgs} args - Arguments to filter NbtiTypeStats to count.
     * @example
     * // Count the number of NbtiTypeStats
     * const count = await prisma.nbtiTypeStat.count({
     *   where: {
     *     // ... the filter for the NbtiTypeStats we want to count
     *   }
     * })
    **/
    count<T extends NbtiTypeStatCountArgs>(
      args?: Subset<T, NbtiTypeStatCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NbtiTypeStatCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NbtiTypeStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiTypeStatAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NbtiTypeStatAggregateArgs>(args: Subset<T, NbtiTypeStatAggregateArgs>): Prisma.PrismaPromise<GetNbtiTypeStatAggregateType<T>>

    /**
     * Group by NbtiTypeStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiTypeStatGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NbtiTypeStatGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NbtiTypeStatGroupByArgs['orderBy'] }
        : { orderBy?: NbtiTypeStatGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NbtiTypeStatGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNbtiTypeStatGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NbtiTypeStat model
   */
  readonly fields: NbtiTypeStatFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NbtiTypeStat.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NbtiTypeStatClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the NbtiTypeStat model
   */
  interface NbtiTypeStatFieldRefs {
    readonly dateKst: FieldRef<"NbtiTypeStat", 'DateTime'>
    readonly step: FieldRef<"NbtiTypeStat", 'Int'>
    readonly resultCode: FieldRef<"NbtiTypeStat", 'String'>
    readonly count: FieldRef<"NbtiTypeStat", 'Int'>
    readonly updatedAt: FieldRef<"NbtiTypeStat", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * NbtiTypeStat findUnique
   */
  export type NbtiTypeStatFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiTypeStat to fetch.
     */
    where: NbtiTypeStatWhereUniqueInput
  }

  /**
   * NbtiTypeStat findUniqueOrThrow
   */
  export type NbtiTypeStatFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiTypeStat to fetch.
     */
    where: NbtiTypeStatWhereUniqueInput
  }

  /**
   * NbtiTypeStat findFirst
   */
  export type NbtiTypeStatFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiTypeStat to fetch.
     */
    where?: NbtiTypeStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiTypeStats to fetch.
     */
    orderBy?: NbtiTypeStatOrderByWithRelationInput | NbtiTypeStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NbtiTypeStats.
     */
    cursor?: NbtiTypeStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiTypeStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiTypeStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NbtiTypeStats.
     */
    distinct?: NbtiTypeStatScalarFieldEnum | NbtiTypeStatScalarFieldEnum[]
  }

  /**
   * NbtiTypeStat findFirstOrThrow
   */
  export type NbtiTypeStatFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiTypeStat to fetch.
     */
    where?: NbtiTypeStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiTypeStats to fetch.
     */
    orderBy?: NbtiTypeStatOrderByWithRelationInput | NbtiTypeStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NbtiTypeStats.
     */
    cursor?: NbtiTypeStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiTypeStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiTypeStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NbtiTypeStats.
     */
    distinct?: NbtiTypeStatScalarFieldEnum | NbtiTypeStatScalarFieldEnum[]
  }

  /**
   * NbtiTypeStat findMany
   */
  export type NbtiTypeStatFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiTypeStats to fetch.
     */
    where?: NbtiTypeStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiTypeStats to fetch.
     */
    orderBy?: NbtiTypeStatOrderByWithRelationInput | NbtiTypeStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NbtiTypeStats.
     */
    cursor?: NbtiTypeStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiTypeStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiTypeStats.
     */
    skip?: number
    distinct?: NbtiTypeStatScalarFieldEnum | NbtiTypeStatScalarFieldEnum[]
  }

  /**
   * NbtiTypeStat create
   */
  export type NbtiTypeStatCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * The data needed to create a NbtiTypeStat.
     */
    data: XOR<NbtiTypeStatCreateInput, NbtiTypeStatUncheckedCreateInput>
  }

  /**
   * NbtiTypeStat createMany
   */
  export type NbtiTypeStatCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NbtiTypeStats.
     */
    data: NbtiTypeStatCreateManyInput | NbtiTypeStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NbtiTypeStat createManyAndReturn
   */
  export type NbtiTypeStatCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * The data used to create many NbtiTypeStats.
     */
    data: NbtiTypeStatCreateManyInput | NbtiTypeStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NbtiTypeStat update
   */
  export type NbtiTypeStatUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * The data needed to update a NbtiTypeStat.
     */
    data: XOR<NbtiTypeStatUpdateInput, NbtiTypeStatUncheckedUpdateInput>
    /**
     * Choose, which NbtiTypeStat to update.
     */
    where: NbtiTypeStatWhereUniqueInput
  }

  /**
   * NbtiTypeStat updateMany
   */
  export type NbtiTypeStatUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NbtiTypeStats.
     */
    data: XOR<NbtiTypeStatUpdateManyMutationInput, NbtiTypeStatUncheckedUpdateManyInput>
    /**
     * Filter which NbtiTypeStats to update
     */
    where?: NbtiTypeStatWhereInput
    /**
     * Limit how many NbtiTypeStats to update.
     */
    limit?: number
  }

  /**
   * NbtiTypeStat updateManyAndReturn
   */
  export type NbtiTypeStatUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * The data used to update NbtiTypeStats.
     */
    data: XOR<NbtiTypeStatUpdateManyMutationInput, NbtiTypeStatUncheckedUpdateManyInput>
    /**
     * Filter which NbtiTypeStats to update
     */
    where?: NbtiTypeStatWhereInput
    /**
     * Limit how many NbtiTypeStats to update.
     */
    limit?: number
  }

  /**
   * NbtiTypeStat upsert
   */
  export type NbtiTypeStatUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * The filter to search for the NbtiTypeStat to update in case it exists.
     */
    where: NbtiTypeStatWhereUniqueInput
    /**
     * In case the NbtiTypeStat found by the `where` argument doesn't exist, create a new NbtiTypeStat with this data.
     */
    create: XOR<NbtiTypeStatCreateInput, NbtiTypeStatUncheckedCreateInput>
    /**
     * In case the NbtiTypeStat was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NbtiTypeStatUpdateInput, NbtiTypeStatUncheckedUpdateInput>
  }

  /**
   * NbtiTypeStat delete
   */
  export type NbtiTypeStatDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
    /**
     * Filter which NbtiTypeStat to delete.
     */
    where: NbtiTypeStatWhereUniqueInput
  }

  /**
   * NbtiTypeStat deleteMany
   */
  export type NbtiTypeStatDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NbtiTypeStats to delete
     */
    where?: NbtiTypeStatWhereInput
    /**
     * Limit how many NbtiTypeStats to delete.
     */
    limit?: number
  }

  /**
   * NbtiTypeStat without action
   */
  export type NbtiTypeStatDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiTypeStat
     */
    select?: NbtiTypeStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiTypeStat
     */
    omit?: NbtiTypeStatOmit<ExtArgs> | null
  }


  /**
   * Model NbtiHourlyStat
   */

  export type AggregateNbtiHourlyStat = {
    _count: NbtiHourlyStatCountAggregateOutputType | null
    _avg: NbtiHourlyStatAvgAggregateOutputType | null
    _sum: NbtiHourlyStatSumAggregateOutputType | null
    _min: NbtiHourlyStatMinAggregateOutputType | null
    _max: NbtiHourlyStatMaxAggregateOutputType | null
  }

  export type NbtiHourlyStatAvgAggregateOutputType = {
    hourKst: number | null
    count: number | null
  }

  export type NbtiHourlyStatSumAggregateOutputType = {
    hourKst: number | null
    count: number | null
  }

  export type NbtiHourlyStatMinAggregateOutputType = {
    dateKst: Date | null
    hourKst: number | null
    count: number | null
    updatedAt: Date | null
  }

  export type NbtiHourlyStatMaxAggregateOutputType = {
    dateKst: Date | null
    hourKst: number | null
    count: number | null
    updatedAt: Date | null
  }

  export type NbtiHourlyStatCountAggregateOutputType = {
    dateKst: number
    hourKst: number
    count: number
    updatedAt: number
    _all: number
  }


  export type NbtiHourlyStatAvgAggregateInputType = {
    hourKst?: true
    count?: true
  }

  export type NbtiHourlyStatSumAggregateInputType = {
    hourKst?: true
    count?: true
  }

  export type NbtiHourlyStatMinAggregateInputType = {
    dateKst?: true
    hourKst?: true
    count?: true
    updatedAt?: true
  }

  export type NbtiHourlyStatMaxAggregateInputType = {
    dateKst?: true
    hourKst?: true
    count?: true
    updatedAt?: true
  }

  export type NbtiHourlyStatCountAggregateInputType = {
    dateKst?: true
    hourKst?: true
    count?: true
    updatedAt?: true
    _all?: true
  }

  export type NbtiHourlyStatAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NbtiHourlyStat to aggregate.
     */
    where?: NbtiHourlyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiHourlyStats to fetch.
     */
    orderBy?: NbtiHourlyStatOrderByWithRelationInput | NbtiHourlyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NbtiHourlyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiHourlyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiHourlyStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NbtiHourlyStats
    **/
    _count?: true | NbtiHourlyStatCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NbtiHourlyStatAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NbtiHourlyStatSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NbtiHourlyStatMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NbtiHourlyStatMaxAggregateInputType
  }

  export type GetNbtiHourlyStatAggregateType<T extends NbtiHourlyStatAggregateArgs> = {
        [P in keyof T & keyof AggregateNbtiHourlyStat]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNbtiHourlyStat[P]>
      : GetScalarType<T[P], AggregateNbtiHourlyStat[P]>
  }




  export type NbtiHourlyStatGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NbtiHourlyStatWhereInput
    orderBy?: NbtiHourlyStatOrderByWithAggregationInput | NbtiHourlyStatOrderByWithAggregationInput[]
    by: NbtiHourlyStatScalarFieldEnum[] | NbtiHourlyStatScalarFieldEnum
    having?: NbtiHourlyStatScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NbtiHourlyStatCountAggregateInputType | true
    _avg?: NbtiHourlyStatAvgAggregateInputType
    _sum?: NbtiHourlyStatSumAggregateInputType
    _min?: NbtiHourlyStatMinAggregateInputType
    _max?: NbtiHourlyStatMaxAggregateInputType
  }

  export type NbtiHourlyStatGroupByOutputType = {
    dateKst: Date
    hourKst: number
    count: number
    updatedAt: Date
    _count: NbtiHourlyStatCountAggregateOutputType | null
    _avg: NbtiHourlyStatAvgAggregateOutputType | null
    _sum: NbtiHourlyStatSumAggregateOutputType | null
    _min: NbtiHourlyStatMinAggregateOutputType | null
    _max: NbtiHourlyStatMaxAggregateOutputType | null
  }

  type GetNbtiHourlyStatGroupByPayload<T extends NbtiHourlyStatGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NbtiHourlyStatGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NbtiHourlyStatGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NbtiHourlyStatGroupByOutputType[P]>
            : GetScalarType<T[P], NbtiHourlyStatGroupByOutputType[P]>
        }
      >
    >


  export type NbtiHourlyStatSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    dateKst?: boolean
    hourKst?: boolean
    count?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["nbtiHourlyStat"]>

  export type NbtiHourlyStatSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    dateKst?: boolean
    hourKst?: boolean
    count?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["nbtiHourlyStat"]>

  export type NbtiHourlyStatSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    dateKst?: boolean
    hourKst?: boolean
    count?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["nbtiHourlyStat"]>

  export type NbtiHourlyStatSelectScalar = {
    dateKst?: boolean
    hourKst?: boolean
    count?: boolean
    updatedAt?: boolean
  }

  export type NbtiHourlyStatOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"dateKst" | "hourKst" | "count" | "updatedAt", ExtArgs["result"]["nbtiHourlyStat"]>

  export type $NbtiHourlyStatPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NbtiHourlyStat"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      dateKst: Date
      hourKst: number
      count: number
      updatedAt: Date
    }, ExtArgs["result"]["nbtiHourlyStat"]>
    composites: {}
  }

  type NbtiHourlyStatGetPayload<S extends boolean | null | undefined | NbtiHourlyStatDefaultArgs> = $Result.GetResult<Prisma.$NbtiHourlyStatPayload, S>

  type NbtiHourlyStatCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NbtiHourlyStatFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NbtiHourlyStatCountAggregateInputType | true
    }

  export interface NbtiHourlyStatDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NbtiHourlyStat'], meta: { name: 'NbtiHourlyStat' } }
    /**
     * Find zero or one NbtiHourlyStat that matches the filter.
     * @param {NbtiHourlyStatFindUniqueArgs} args - Arguments to find a NbtiHourlyStat
     * @example
     * // Get one NbtiHourlyStat
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NbtiHourlyStatFindUniqueArgs>(args: SelectSubset<T, NbtiHourlyStatFindUniqueArgs<ExtArgs>>): Prisma__NbtiHourlyStatClient<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NbtiHourlyStat that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NbtiHourlyStatFindUniqueOrThrowArgs} args - Arguments to find a NbtiHourlyStat
     * @example
     * // Get one NbtiHourlyStat
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NbtiHourlyStatFindUniqueOrThrowArgs>(args: SelectSubset<T, NbtiHourlyStatFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NbtiHourlyStatClient<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NbtiHourlyStat that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiHourlyStatFindFirstArgs} args - Arguments to find a NbtiHourlyStat
     * @example
     * // Get one NbtiHourlyStat
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NbtiHourlyStatFindFirstArgs>(args?: SelectSubset<T, NbtiHourlyStatFindFirstArgs<ExtArgs>>): Prisma__NbtiHourlyStatClient<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NbtiHourlyStat that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiHourlyStatFindFirstOrThrowArgs} args - Arguments to find a NbtiHourlyStat
     * @example
     * // Get one NbtiHourlyStat
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NbtiHourlyStatFindFirstOrThrowArgs>(args?: SelectSubset<T, NbtiHourlyStatFindFirstOrThrowArgs<ExtArgs>>): Prisma__NbtiHourlyStatClient<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NbtiHourlyStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiHourlyStatFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NbtiHourlyStats
     * const nbtiHourlyStats = await prisma.nbtiHourlyStat.findMany()
     * 
     * // Get first 10 NbtiHourlyStats
     * const nbtiHourlyStats = await prisma.nbtiHourlyStat.findMany({ take: 10 })
     * 
     * // Only select the `dateKst`
     * const nbtiHourlyStatWithDateKstOnly = await prisma.nbtiHourlyStat.findMany({ select: { dateKst: true } })
     * 
     */
    findMany<T extends NbtiHourlyStatFindManyArgs>(args?: SelectSubset<T, NbtiHourlyStatFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NbtiHourlyStat.
     * @param {NbtiHourlyStatCreateArgs} args - Arguments to create a NbtiHourlyStat.
     * @example
     * // Create one NbtiHourlyStat
     * const NbtiHourlyStat = await prisma.nbtiHourlyStat.create({
     *   data: {
     *     // ... data to create a NbtiHourlyStat
     *   }
     * })
     * 
     */
    create<T extends NbtiHourlyStatCreateArgs>(args: SelectSubset<T, NbtiHourlyStatCreateArgs<ExtArgs>>): Prisma__NbtiHourlyStatClient<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NbtiHourlyStats.
     * @param {NbtiHourlyStatCreateManyArgs} args - Arguments to create many NbtiHourlyStats.
     * @example
     * // Create many NbtiHourlyStats
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NbtiHourlyStatCreateManyArgs>(args?: SelectSubset<T, NbtiHourlyStatCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many NbtiHourlyStats and returns the data saved in the database.
     * @param {NbtiHourlyStatCreateManyAndReturnArgs} args - Arguments to create many NbtiHourlyStats.
     * @example
     * // Create many NbtiHourlyStats
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many NbtiHourlyStats and only return the `dateKst`
     * const nbtiHourlyStatWithDateKstOnly = await prisma.nbtiHourlyStat.createManyAndReturn({
     *   select: { dateKst: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NbtiHourlyStatCreateManyAndReturnArgs>(args?: SelectSubset<T, NbtiHourlyStatCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a NbtiHourlyStat.
     * @param {NbtiHourlyStatDeleteArgs} args - Arguments to delete one NbtiHourlyStat.
     * @example
     * // Delete one NbtiHourlyStat
     * const NbtiHourlyStat = await prisma.nbtiHourlyStat.delete({
     *   where: {
     *     // ... filter to delete one NbtiHourlyStat
     *   }
     * })
     * 
     */
    delete<T extends NbtiHourlyStatDeleteArgs>(args: SelectSubset<T, NbtiHourlyStatDeleteArgs<ExtArgs>>): Prisma__NbtiHourlyStatClient<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NbtiHourlyStat.
     * @param {NbtiHourlyStatUpdateArgs} args - Arguments to update one NbtiHourlyStat.
     * @example
     * // Update one NbtiHourlyStat
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NbtiHourlyStatUpdateArgs>(args: SelectSubset<T, NbtiHourlyStatUpdateArgs<ExtArgs>>): Prisma__NbtiHourlyStatClient<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NbtiHourlyStats.
     * @param {NbtiHourlyStatDeleteManyArgs} args - Arguments to filter NbtiHourlyStats to delete.
     * @example
     * // Delete a few NbtiHourlyStats
     * const { count } = await prisma.nbtiHourlyStat.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NbtiHourlyStatDeleteManyArgs>(args?: SelectSubset<T, NbtiHourlyStatDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NbtiHourlyStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiHourlyStatUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NbtiHourlyStats
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NbtiHourlyStatUpdateManyArgs>(args: SelectSubset<T, NbtiHourlyStatUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NbtiHourlyStats and returns the data updated in the database.
     * @param {NbtiHourlyStatUpdateManyAndReturnArgs} args - Arguments to update many NbtiHourlyStats.
     * @example
     * // Update many NbtiHourlyStats
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more NbtiHourlyStats and only return the `dateKst`
     * const nbtiHourlyStatWithDateKstOnly = await prisma.nbtiHourlyStat.updateManyAndReturn({
     *   select: { dateKst: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends NbtiHourlyStatUpdateManyAndReturnArgs>(args: SelectSubset<T, NbtiHourlyStatUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one NbtiHourlyStat.
     * @param {NbtiHourlyStatUpsertArgs} args - Arguments to update or create a NbtiHourlyStat.
     * @example
     * // Update or create a NbtiHourlyStat
     * const nbtiHourlyStat = await prisma.nbtiHourlyStat.upsert({
     *   create: {
     *     // ... data to create a NbtiHourlyStat
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NbtiHourlyStat we want to update
     *   }
     * })
     */
    upsert<T extends NbtiHourlyStatUpsertArgs>(args: SelectSubset<T, NbtiHourlyStatUpsertArgs<ExtArgs>>): Prisma__NbtiHourlyStatClient<$Result.GetResult<Prisma.$NbtiHourlyStatPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NbtiHourlyStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiHourlyStatCountArgs} args - Arguments to filter NbtiHourlyStats to count.
     * @example
     * // Count the number of NbtiHourlyStats
     * const count = await prisma.nbtiHourlyStat.count({
     *   where: {
     *     // ... the filter for the NbtiHourlyStats we want to count
     *   }
     * })
    **/
    count<T extends NbtiHourlyStatCountArgs>(
      args?: Subset<T, NbtiHourlyStatCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NbtiHourlyStatCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NbtiHourlyStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiHourlyStatAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NbtiHourlyStatAggregateArgs>(args: Subset<T, NbtiHourlyStatAggregateArgs>): Prisma.PrismaPromise<GetNbtiHourlyStatAggregateType<T>>

    /**
     * Group by NbtiHourlyStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NbtiHourlyStatGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NbtiHourlyStatGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NbtiHourlyStatGroupByArgs['orderBy'] }
        : { orderBy?: NbtiHourlyStatGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NbtiHourlyStatGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNbtiHourlyStatGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NbtiHourlyStat model
   */
  readonly fields: NbtiHourlyStatFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NbtiHourlyStat.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NbtiHourlyStatClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the NbtiHourlyStat model
   */
  interface NbtiHourlyStatFieldRefs {
    readonly dateKst: FieldRef<"NbtiHourlyStat", 'DateTime'>
    readonly hourKst: FieldRef<"NbtiHourlyStat", 'Int'>
    readonly count: FieldRef<"NbtiHourlyStat", 'Int'>
    readonly updatedAt: FieldRef<"NbtiHourlyStat", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * NbtiHourlyStat findUnique
   */
  export type NbtiHourlyStatFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiHourlyStat to fetch.
     */
    where: NbtiHourlyStatWhereUniqueInput
  }

  /**
   * NbtiHourlyStat findUniqueOrThrow
   */
  export type NbtiHourlyStatFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiHourlyStat to fetch.
     */
    where: NbtiHourlyStatWhereUniqueInput
  }

  /**
   * NbtiHourlyStat findFirst
   */
  export type NbtiHourlyStatFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiHourlyStat to fetch.
     */
    where?: NbtiHourlyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiHourlyStats to fetch.
     */
    orderBy?: NbtiHourlyStatOrderByWithRelationInput | NbtiHourlyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NbtiHourlyStats.
     */
    cursor?: NbtiHourlyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiHourlyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiHourlyStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NbtiHourlyStats.
     */
    distinct?: NbtiHourlyStatScalarFieldEnum | NbtiHourlyStatScalarFieldEnum[]
  }

  /**
   * NbtiHourlyStat findFirstOrThrow
   */
  export type NbtiHourlyStatFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiHourlyStat to fetch.
     */
    where?: NbtiHourlyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiHourlyStats to fetch.
     */
    orderBy?: NbtiHourlyStatOrderByWithRelationInput | NbtiHourlyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NbtiHourlyStats.
     */
    cursor?: NbtiHourlyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiHourlyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiHourlyStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NbtiHourlyStats.
     */
    distinct?: NbtiHourlyStatScalarFieldEnum | NbtiHourlyStatScalarFieldEnum[]
  }

  /**
   * NbtiHourlyStat findMany
   */
  export type NbtiHourlyStatFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * Filter, which NbtiHourlyStats to fetch.
     */
    where?: NbtiHourlyStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NbtiHourlyStats to fetch.
     */
    orderBy?: NbtiHourlyStatOrderByWithRelationInput | NbtiHourlyStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NbtiHourlyStats.
     */
    cursor?: NbtiHourlyStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NbtiHourlyStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NbtiHourlyStats.
     */
    skip?: number
    distinct?: NbtiHourlyStatScalarFieldEnum | NbtiHourlyStatScalarFieldEnum[]
  }

  /**
   * NbtiHourlyStat create
   */
  export type NbtiHourlyStatCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * The data needed to create a NbtiHourlyStat.
     */
    data: XOR<NbtiHourlyStatCreateInput, NbtiHourlyStatUncheckedCreateInput>
  }

  /**
   * NbtiHourlyStat createMany
   */
  export type NbtiHourlyStatCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NbtiHourlyStats.
     */
    data: NbtiHourlyStatCreateManyInput | NbtiHourlyStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NbtiHourlyStat createManyAndReturn
   */
  export type NbtiHourlyStatCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * The data used to create many NbtiHourlyStats.
     */
    data: NbtiHourlyStatCreateManyInput | NbtiHourlyStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NbtiHourlyStat update
   */
  export type NbtiHourlyStatUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * The data needed to update a NbtiHourlyStat.
     */
    data: XOR<NbtiHourlyStatUpdateInput, NbtiHourlyStatUncheckedUpdateInput>
    /**
     * Choose, which NbtiHourlyStat to update.
     */
    where: NbtiHourlyStatWhereUniqueInput
  }

  /**
   * NbtiHourlyStat updateMany
   */
  export type NbtiHourlyStatUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NbtiHourlyStats.
     */
    data: XOR<NbtiHourlyStatUpdateManyMutationInput, NbtiHourlyStatUncheckedUpdateManyInput>
    /**
     * Filter which NbtiHourlyStats to update
     */
    where?: NbtiHourlyStatWhereInput
    /**
     * Limit how many NbtiHourlyStats to update.
     */
    limit?: number
  }

  /**
   * NbtiHourlyStat updateManyAndReturn
   */
  export type NbtiHourlyStatUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * The data used to update NbtiHourlyStats.
     */
    data: XOR<NbtiHourlyStatUpdateManyMutationInput, NbtiHourlyStatUncheckedUpdateManyInput>
    /**
     * Filter which NbtiHourlyStats to update
     */
    where?: NbtiHourlyStatWhereInput
    /**
     * Limit how many NbtiHourlyStats to update.
     */
    limit?: number
  }

  /**
   * NbtiHourlyStat upsert
   */
  export type NbtiHourlyStatUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * The filter to search for the NbtiHourlyStat to update in case it exists.
     */
    where: NbtiHourlyStatWhereUniqueInput
    /**
     * In case the NbtiHourlyStat found by the `where` argument doesn't exist, create a new NbtiHourlyStat with this data.
     */
    create: XOR<NbtiHourlyStatCreateInput, NbtiHourlyStatUncheckedCreateInput>
    /**
     * In case the NbtiHourlyStat was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NbtiHourlyStatUpdateInput, NbtiHourlyStatUncheckedUpdateInput>
  }

  /**
   * NbtiHourlyStat delete
   */
  export type NbtiHourlyStatDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
    /**
     * Filter which NbtiHourlyStat to delete.
     */
    where: NbtiHourlyStatWhereUniqueInput
  }

  /**
   * NbtiHourlyStat deleteMany
   */
  export type NbtiHourlyStatDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NbtiHourlyStats to delete
     */
    where?: NbtiHourlyStatWhereInput
    /**
     * Limit how many NbtiHourlyStats to delete.
     */
    limit?: number
  }

  /**
   * NbtiHourlyStat without action
   */
  export type NbtiHourlyStatDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NbtiHourlyStat
     */
    select?: NbtiHourlyStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NbtiHourlyStat
     */
    omit?: NbtiHourlyStatOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const NbtiEventScalarFieldEnum: {
    id: 'id',
    eventId: 'eventId',
    event: 'event',
    data: 'data',
    ts: 'ts',
    dateKst: 'dateKst',
    hourKst: 'hourKst'
  };

  export type NbtiEventScalarFieldEnum = (typeof NbtiEventScalarFieldEnum)[keyof typeof NbtiEventScalarFieldEnum]


  export const NbtiDailyStatScalarFieldEnum: {
    dateKst: 'dateKst',
    pageViews: 'pageViews',
    step1Complete: 'step1Complete',
    step2Intro: 'step2Intro',
    step2Complete: 'step2Complete',
    shareClick: 'shareClick',
    updatedAt: 'updatedAt'
  };

  export type NbtiDailyStatScalarFieldEnum = (typeof NbtiDailyStatScalarFieldEnum)[keyof typeof NbtiDailyStatScalarFieldEnum]


  export const NbtiTypeStatScalarFieldEnum: {
    dateKst: 'dateKst',
    step: 'step',
    resultCode: 'resultCode',
    count: 'count',
    updatedAt: 'updatedAt'
  };

  export type NbtiTypeStatScalarFieldEnum = (typeof NbtiTypeStatScalarFieldEnum)[keyof typeof NbtiTypeStatScalarFieldEnum]


  export const NbtiHourlyStatScalarFieldEnum: {
    dateKst: 'dateKst',
    hourKst: 'hourKst',
    count: 'count',
    updatedAt: 'updatedAt'
  };

  export type NbtiHourlyStatScalarFieldEnum = (typeof NbtiHourlyStatScalarFieldEnum)[keyof typeof NbtiHourlyStatScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type NbtiEventWhereInput = {
    AND?: NbtiEventWhereInput | NbtiEventWhereInput[]
    OR?: NbtiEventWhereInput[]
    NOT?: NbtiEventWhereInput | NbtiEventWhereInput[]
    id?: BigIntFilter<"NbtiEvent"> | bigint | number
    eventId?: UuidNullableFilter<"NbtiEvent"> | string | null
    event?: StringFilter<"NbtiEvent"> | string
    data?: JsonNullableFilter<"NbtiEvent">
    ts?: DateTimeFilter<"NbtiEvent"> | Date | string
    dateKst?: DateTimeFilter<"NbtiEvent"> | Date | string
    hourKst?: IntFilter<"NbtiEvent"> | number
  }

  export type NbtiEventOrderByWithRelationInput = {
    id?: SortOrder
    eventId?: SortOrderInput | SortOrder
    event?: SortOrder
    data?: SortOrderInput | SortOrder
    ts?: SortOrder
    dateKst?: SortOrder
    hourKst?: SortOrder
  }

  export type NbtiEventWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    eventId?: string
    AND?: NbtiEventWhereInput | NbtiEventWhereInput[]
    OR?: NbtiEventWhereInput[]
    NOT?: NbtiEventWhereInput | NbtiEventWhereInput[]
    event?: StringFilter<"NbtiEvent"> | string
    data?: JsonNullableFilter<"NbtiEvent">
    ts?: DateTimeFilter<"NbtiEvent"> | Date | string
    dateKst?: DateTimeFilter<"NbtiEvent"> | Date | string
    hourKst?: IntFilter<"NbtiEvent"> | number
  }, "id" | "eventId">

  export type NbtiEventOrderByWithAggregationInput = {
    id?: SortOrder
    eventId?: SortOrderInput | SortOrder
    event?: SortOrder
    data?: SortOrderInput | SortOrder
    ts?: SortOrder
    dateKst?: SortOrder
    hourKst?: SortOrder
    _count?: NbtiEventCountOrderByAggregateInput
    _avg?: NbtiEventAvgOrderByAggregateInput
    _max?: NbtiEventMaxOrderByAggregateInput
    _min?: NbtiEventMinOrderByAggregateInput
    _sum?: NbtiEventSumOrderByAggregateInput
  }

  export type NbtiEventScalarWhereWithAggregatesInput = {
    AND?: NbtiEventScalarWhereWithAggregatesInput | NbtiEventScalarWhereWithAggregatesInput[]
    OR?: NbtiEventScalarWhereWithAggregatesInput[]
    NOT?: NbtiEventScalarWhereWithAggregatesInput | NbtiEventScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"NbtiEvent"> | bigint | number
    eventId?: UuidNullableWithAggregatesFilter<"NbtiEvent"> | string | null
    event?: StringWithAggregatesFilter<"NbtiEvent"> | string
    data?: JsonNullableWithAggregatesFilter<"NbtiEvent">
    ts?: DateTimeWithAggregatesFilter<"NbtiEvent"> | Date | string
    dateKst?: DateTimeWithAggregatesFilter<"NbtiEvent"> | Date | string
    hourKst?: IntWithAggregatesFilter<"NbtiEvent"> | number
  }

  export type NbtiDailyStatWhereInput = {
    AND?: NbtiDailyStatWhereInput | NbtiDailyStatWhereInput[]
    OR?: NbtiDailyStatWhereInput[]
    NOT?: NbtiDailyStatWhereInput | NbtiDailyStatWhereInput[]
    dateKst?: DateTimeFilter<"NbtiDailyStat"> | Date | string
    pageViews?: IntFilter<"NbtiDailyStat"> | number
    step1Complete?: IntFilter<"NbtiDailyStat"> | number
    step2Intro?: IntFilter<"NbtiDailyStat"> | number
    step2Complete?: IntFilter<"NbtiDailyStat"> | number
    shareClick?: IntFilter<"NbtiDailyStat"> | number
    updatedAt?: DateTimeFilter<"NbtiDailyStat"> | Date | string
  }

  export type NbtiDailyStatOrderByWithRelationInput = {
    dateKst?: SortOrder
    pageViews?: SortOrder
    step1Complete?: SortOrder
    step2Intro?: SortOrder
    step2Complete?: SortOrder
    shareClick?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiDailyStatWhereUniqueInput = Prisma.AtLeast<{
    dateKst?: Date | string
    AND?: NbtiDailyStatWhereInput | NbtiDailyStatWhereInput[]
    OR?: NbtiDailyStatWhereInput[]
    NOT?: NbtiDailyStatWhereInput | NbtiDailyStatWhereInput[]
    pageViews?: IntFilter<"NbtiDailyStat"> | number
    step1Complete?: IntFilter<"NbtiDailyStat"> | number
    step2Intro?: IntFilter<"NbtiDailyStat"> | number
    step2Complete?: IntFilter<"NbtiDailyStat"> | number
    shareClick?: IntFilter<"NbtiDailyStat"> | number
    updatedAt?: DateTimeFilter<"NbtiDailyStat"> | Date | string
  }, "dateKst">

  export type NbtiDailyStatOrderByWithAggregationInput = {
    dateKst?: SortOrder
    pageViews?: SortOrder
    step1Complete?: SortOrder
    step2Intro?: SortOrder
    step2Complete?: SortOrder
    shareClick?: SortOrder
    updatedAt?: SortOrder
    _count?: NbtiDailyStatCountOrderByAggregateInput
    _avg?: NbtiDailyStatAvgOrderByAggregateInput
    _max?: NbtiDailyStatMaxOrderByAggregateInput
    _min?: NbtiDailyStatMinOrderByAggregateInput
    _sum?: NbtiDailyStatSumOrderByAggregateInput
  }

  export type NbtiDailyStatScalarWhereWithAggregatesInput = {
    AND?: NbtiDailyStatScalarWhereWithAggregatesInput | NbtiDailyStatScalarWhereWithAggregatesInput[]
    OR?: NbtiDailyStatScalarWhereWithAggregatesInput[]
    NOT?: NbtiDailyStatScalarWhereWithAggregatesInput | NbtiDailyStatScalarWhereWithAggregatesInput[]
    dateKst?: DateTimeWithAggregatesFilter<"NbtiDailyStat"> | Date | string
    pageViews?: IntWithAggregatesFilter<"NbtiDailyStat"> | number
    step1Complete?: IntWithAggregatesFilter<"NbtiDailyStat"> | number
    step2Intro?: IntWithAggregatesFilter<"NbtiDailyStat"> | number
    step2Complete?: IntWithAggregatesFilter<"NbtiDailyStat"> | number
    shareClick?: IntWithAggregatesFilter<"NbtiDailyStat"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"NbtiDailyStat"> | Date | string
  }

  export type NbtiTypeStatWhereInput = {
    AND?: NbtiTypeStatWhereInput | NbtiTypeStatWhereInput[]
    OR?: NbtiTypeStatWhereInput[]
    NOT?: NbtiTypeStatWhereInput | NbtiTypeStatWhereInput[]
    dateKst?: DateTimeFilter<"NbtiTypeStat"> | Date | string
    step?: IntFilter<"NbtiTypeStat"> | number
    resultCode?: StringFilter<"NbtiTypeStat"> | string
    count?: IntFilter<"NbtiTypeStat"> | number
    updatedAt?: DateTimeFilter<"NbtiTypeStat"> | Date | string
  }

  export type NbtiTypeStatOrderByWithRelationInput = {
    dateKst?: SortOrder
    step?: SortOrder
    resultCode?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiTypeStatWhereUniqueInput = Prisma.AtLeast<{
    dateKst_step_resultCode?: NbtiTypeStatDateKstStepResultCodeCompoundUniqueInput
    AND?: NbtiTypeStatWhereInput | NbtiTypeStatWhereInput[]
    OR?: NbtiTypeStatWhereInput[]
    NOT?: NbtiTypeStatWhereInput | NbtiTypeStatWhereInput[]
    dateKst?: DateTimeFilter<"NbtiTypeStat"> | Date | string
    step?: IntFilter<"NbtiTypeStat"> | number
    resultCode?: StringFilter<"NbtiTypeStat"> | string
    count?: IntFilter<"NbtiTypeStat"> | number
    updatedAt?: DateTimeFilter<"NbtiTypeStat"> | Date | string
  }, "dateKst_step_resultCode">

  export type NbtiTypeStatOrderByWithAggregationInput = {
    dateKst?: SortOrder
    step?: SortOrder
    resultCode?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
    _count?: NbtiTypeStatCountOrderByAggregateInput
    _avg?: NbtiTypeStatAvgOrderByAggregateInput
    _max?: NbtiTypeStatMaxOrderByAggregateInput
    _min?: NbtiTypeStatMinOrderByAggregateInput
    _sum?: NbtiTypeStatSumOrderByAggregateInput
  }

  export type NbtiTypeStatScalarWhereWithAggregatesInput = {
    AND?: NbtiTypeStatScalarWhereWithAggregatesInput | NbtiTypeStatScalarWhereWithAggregatesInput[]
    OR?: NbtiTypeStatScalarWhereWithAggregatesInput[]
    NOT?: NbtiTypeStatScalarWhereWithAggregatesInput | NbtiTypeStatScalarWhereWithAggregatesInput[]
    dateKst?: DateTimeWithAggregatesFilter<"NbtiTypeStat"> | Date | string
    step?: IntWithAggregatesFilter<"NbtiTypeStat"> | number
    resultCode?: StringWithAggregatesFilter<"NbtiTypeStat"> | string
    count?: IntWithAggregatesFilter<"NbtiTypeStat"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"NbtiTypeStat"> | Date | string
  }

  export type NbtiHourlyStatWhereInput = {
    AND?: NbtiHourlyStatWhereInput | NbtiHourlyStatWhereInput[]
    OR?: NbtiHourlyStatWhereInput[]
    NOT?: NbtiHourlyStatWhereInput | NbtiHourlyStatWhereInput[]
    dateKst?: DateTimeFilter<"NbtiHourlyStat"> | Date | string
    hourKst?: IntFilter<"NbtiHourlyStat"> | number
    count?: IntFilter<"NbtiHourlyStat"> | number
    updatedAt?: DateTimeFilter<"NbtiHourlyStat"> | Date | string
  }

  export type NbtiHourlyStatOrderByWithRelationInput = {
    dateKst?: SortOrder
    hourKst?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiHourlyStatWhereUniqueInput = Prisma.AtLeast<{
    dateKst_hourKst?: NbtiHourlyStatDateKstHourKstCompoundUniqueInput
    AND?: NbtiHourlyStatWhereInput | NbtiHourlyStatWhereInput[]
    OR?: NbtiHourlyStatWhereInput[]
    NOT?: NbtiHourlyStatWhereInput | NbtiHourlyStatWhereInput[]
    dateKst?: DateTimeFilter<"NbtiHourlyStat"> | Date | string
    hourKst?: IntFilter<"NbtiHourlyStat"> | number
    count?: IntFilter<"NbtiHourlyStat"> | number
    updatedAt?: DateTimeFilter<"NbtiHourlyStat"> | Date | string
  }, "dateKst_hourKst">

  export type NbtiHourlyStatOrderByWithAggregationInput = {
    dateKst?: SortOrder
    hourKst?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
    _count?: NbtiHourlyStatCountOrderByAggregateInput
    _avg?: NbtiHourlyStatAvgOrderByAggregateInput
    _max?: NbtiHourlyStatMaxOrderByAggregateInput
    _min?: NbtiHourlyStatMinOrderByAggregateInput
    _sum?: NbtiHourlyStatSumOrderByAggregateInput
  }

  export type NbtiHourlyStatScalarWhereWithAggregatesInput = {
    AND?: NbtiHourlyStatScalarWhereWithAggregatesInput | NbtiHourlyStatScalarWhereWithAggregatesInput[]
    OR?: NbtiHourlyStatScalarWhereWithAggregatesInput[]
    NOT?: NbtiHourlyStatScalarWhereWithAggregatesInput | NbtiHourlyStatScalarWhereWithAggregatesInput[]
    dateKst?: DateTimeWithAggregatesFilter<"NbtiHourlyStat"> | Date | string
    hourKst?: IntWithAggregatesFilter<"NbtiHourlyStat"> | number
    count?: IntWithAggregatesFilter<"NbtiHourlyStat"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"NbtiHourlyStat"> | Date | string
  }

  export type NbtiEventCreateInput = {
    id?: bigint | number
    eventId?: string | null
    event: string
    data?: NullableJsonNullValueInput | InputJsonValue
    ts: Date | string
    dateKst: Date | string
    hourKst: number
  }

  export type NbtiEventUncheckedCreateInput = {
    id?: bigint | number
    eventId?: string | null
    event: string
    data?: NullableJsonNullValueInput | InputJsonValue
    ts: Date | string
    dateKst: Date | string
    hourKst: number
  }

  export type NbtiEventUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    eventId?: NullableStringFieldUpdateOperationsInput | string | null
    event?: StringFieldUpdateOperationsInput | string
    data?: NullableJsonNullValueInput | InputJsonValue
    ts?: DateTimeFieldUpdateOperationsInput | Date | string
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    hourKst?: IntFieldUpdateOperationsInput | number
  }

  export type NbtiEventUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    eventId?: NullableStringFieldUpdateOperationsInput | string | null
    event?: StringFieldUpdateOperationsInput | string
    data?: NullableJsonNullValueInput | InputJsonValue
    ts?: DateTimeFieldUpdateOperationsInput | Date | string
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    hourKst?: IntFieldUpdateOperationsInput | number
  }

  export type NbtiEventCreateManyInput = {
    id?: bigint | number
    eventId?: string | null
    event: string
    data?: NullableJsonNullValueInput | InputJsonValue
    ts: Date | string
    dateKst: Date | string
    hourKst: number
  }

  export type NbtiEventUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    eventId?: NullableStringFieldUpdateOperationsInput | string | null
    event?: StringFieldUpdateOperationsInput | string
    data?: NullableJsonNullValueInput | InputJsonValue
    ts?: DateTimeFieldUpdateOperationsInput | Date | string
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    hourKst?: IntFieldUpdateOperationsInput | number
  }

  export type NbtiEventUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    eventId?: NullableStringFieldUpdateOperationsInput | string | null
    event?: StringFieldUpdateOperationsInput | string
    data?: NullableJsonNullValueInput | InputJsonValue
    ts?: DateTimeFieldUpdateOperationsInput | Date | string
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    hourKst?: IntFieldUpdateOperationsInput | number
  }

  export type NbtiDailyStatCreateInput = {
    dateKst: Date | string
    pageViews?: number
    step1Complete?: number
    step2Intro?: number
    step2Complete?: number
    shareClick?: number
    updatedAt?: Date | string
  }

  export type NbtiDailyStatUncheckedCreateInput = {
    dateKst: Date | string
    pageViews?: number
    step1Complete?: number
    step2Intro?: number
    step2Complete?: number
    shareClick?: number
    updatedAt?: Date | string
  }

  export type NbtiDailyStatUpdateInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    pageViews?: IntFieldUpdateOperationsInput | number
    step1Complete?: IntFieldUpdateOperationsInput | number
    step2Intro?: IntFieldUpdateOperationsInput | number
    step2Complete?: IntFieldUpdateOperationsInput | number
    shareClick?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiDailyStatUncheckedUpdateInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    pageViews?: IntFieldUpdateOperationsInput | number
    step1Complete?: IntFieldUpdateOperationsInput | number
    step2Intro?: IntFieldUpdateOperationsInput | number
    step2Complete?: IntFieldUpdateOperationsInput | number
    shareClick?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiDailyStatCreateManyInput = {
    dateKst: Date | string
    pageViews?: number
    step1Complete?: number
    step2Intro?: number
    step2Complete?: number
    shareClick?: number
    updatedAt?: Date | string
  }

  export type NbtiDailyStatUpdateManyMutationInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    pageViews?: IntFieldUpdateOperationsInput | number
    step1Complete?: IntFieldUpdateOperationsInput | number
    step2Intro?: IntFieldUpdateOperationsInput | number
    step2Complete?: IntFieldUpdateOperationsInput | number
    shareClick?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiDailyStatUncheckedUpdateManyInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    pageViews?: IntFieldUpdateOperationsInput | number
    step1Complete?: IntFieldUpdateOperationsInput | number
    step2Intro?: IntFieldUpdateOperationsInput | number
    step2Complete?: IntFieldUpdateOperationsInput | number
    shareClick?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiTypeStatCreateInput = {
    dateKst: Date | string
    step: number
    resultCode: string
    count?: number
    updatedAt?: Date | string
  }

  export type NbtiTypeStatUncheckedCreateInput = {
    dateKst: Date | string
    step: number
    resultCode: string
    count?: number
    updatedAt?: Date | string
  }

  export type NbtiTypeStatUpdateInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    step?: IntFieldUpdateOperationsInput | number
    resultCode?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiTypeStatUncheckedUpdateInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    step?: IntFieldUpdateOperationsInput | number
    resultCode?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiTypeStatCreateManyInput = {
    dateKst: Date | string
    step: number
    resultCode: string
    count?: number
    updatedAt?: Date | string
  }

  export type NbtiTypeStatUpdateManyMutationInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    step?: IntFieldUpdateOperationsInput | number
    resultCode?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiTypeStatUncheckedUpdateManyInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    step?: IntFieldUpdateOperationsInput | number
    resultCode?: StringFieldUpdateOperationsInput | string
    count?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiHourlyStatCreateInput = {
    dateKst: Date | string
    hourKst: number
    count?: number
    updatedAt?: Date | string
  }

  export type NbtiHourlyStatUncheckedCreateInput = {
    dateKst: Date | string
    hourKst: number
    count?: number
    updatedAt?: Date | string
  }

  export type NbtiHourlyStatUpdateInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    hourKst?: IntFieldUpdateOperationsInput | number
    count?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiHourlyStatUncheckedUpdateInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    hourKst?: IntFieldUpdateOperationsInput | number
    count?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiHourlyStatCreateManyInput = {
    dateKst: Date | string
    hourKst: number
    count?: number
    updatedAt?: Date | string
  }

  export type NbtiHourlyStatUpdateManyMutationInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    hourKst?: IntFieldUpdateOperationsInput | number
    count?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NbtiHourlyStatUncheckedUpdateManyInput = {
    dateKst?: DateTimeFieldUpdateOperationsInput | Date | string
    hourKst?: IntFieldUpdateOperationsInput | number
    count?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type NbtiEventCountOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    event?: SortOrder
    data?: SortOrder
    ts?: SortOrder
    dateKst?: SortOrder
    hourKst?: SortOrder
  }

  export type NbtiEventAvgOrderByAggregateInput = {
    id?: SortOrder
    hourKst?: SortOrder
  }

  export type NbtiEventMaxOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    event?: SortOrder
    ts?: SortOrder
    dateKst?: SortOrder
    hourKst?: SortOrder
  }

  export type NbtiEventMinOrderByAggregateInput = {
    id?: SortOrder
    eventId?: SortOrder
    event?: SortOrder
    ts?: SortOrder
    dateKst?: SortOrder
    hourKst?: SortOrder
  }

  export type NbtiEventSumOrderByAggregateInput = {
    id?: SortOrder
    hourKst?: SortOrder
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NbtiDailyStatCountOrderByAggregateInput = {
    dateKst?: SortOrder
    pageViews?: SortOrder
    step1Complete?: SortOrder
    step2Intro?: SortOrder
    step2Complete?: SortOrder
    shareClick?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiDailyStatAvgOrderByAggregateInput = {
    pageViews?: SortOrder
    step1Complete?: SortOrder
    step2Intro?: SortOrder
    step2Complete?: SortOrder
    shareClick?: SortOrder
  }

  export type NbtiDailyStatMaxOrderByAggregateInput = {
    dateKst?: SortOrder
    pageViews?: SortOrder
    step1Complete?: SortOrder
    step2Intro?: SortOrder
    step2Complete?: SortOrder
    shareClick?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiDailyStatMinOrderByAggregateInput = {
    dateKst?: SortOrder
    pageViews?: SortOrder
    step1Complete?: SortOrder
    step2Intro?: SortOrder
    step2Complete?: SortOrder
    shareClick?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiDailyStatSumOrderByAggregateInput = {
    pageViews?: SortOrder
    step1Complete?: SortOrder
    step2Intro?: SortOrder
    step2Complete?: SortOrder
    shareClick?: SortOrder
  }

  export type NbtiTypeStatDateKstStepResultCodeCompoundUniqueInput = {
    dateKst: Date | string
    step: number
    resultCode: string
  }

  export type NbtiTypeStatCountOrderByAggregateInput = {
    dateKst?: SortOrder
    step?: SortOrder
    resultCode?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiTypeStatAvgOrderByAggregateInput = {
    step?: SortOrder
    count?: SortOrder
  }

  export type NbtiTypeStatMaxOrderByAggregateInput = {
    dateKst?: SortOrder
    step?: SortOrder
    resultCode?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiTypeStatMinOrderByAggregateInput = {
    dateKst?: SortOrder
    step?: SortOrder
    resultCode?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiTypeStatSumOrderByAggregateInput = {
    step?: SortOrder
    count?: SortOrder
  }

  export type NbtiHourlyStatDateKstHourKstCompoundUniqueInput = {
    dateKst: Date | string
    hourKst: number
  }

  export type NbtiHourlyStatCountOrderByAggregateInput = {
    dateKst?: SortOrder
    hourKst?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiHourlyStatAvgOrderByAggregateInput = {
    hourKst?: SortOrder
    count?: SortOrder
  }

  export type NbtiHourlyStatMaxOrderByAggregateInput = {
    dateKst?: SortOrder
    hourKst?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiHourlyStatMinOrderByAggregateInput = {
    dateKst?: SortOrder
    hourKst?: SortOrder
    count?: SortOrder
    updatedAt?: SortOrder
  }

  export type NbtiHourlyStatSumOrderByAggregateInput = {
    hourKst?: SortOrder
    count?: SortOrder
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}