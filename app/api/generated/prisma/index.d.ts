
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Analyst
 * 
 */
export type Analyst = $Result.DefaultSelection<Prisma.$AnalystPayload>
/**
 * Model Franchise
 * 
 */
export type Franchise = $Result.DefaultSelection<Prisma.$FranchisePayload>
/**
 * Model FranchiseResponsibility
 * 
 */
export type FranchiseResponsibility = $Result.DefaultSelection<Prisma.$FranchiseResponsibilityPayload>
/**
 * Model FranchiseContact
 * 
 */
export type FranchiseContact = $Result.DefaultSelection<Prisma.$FranchiseContactPayload>
/**
 * Model BusinessRule
 * 
 */
export type BusinessRule = $Result.DefaultSelection<Prisma.$BusinessRulePayload>
/**
 * Model Document
 * 
 */
export type Document = $Result.DefaultSelection<Prisma.$DocumentPayload>
/**
 * Model Customization
 * 
 */
export type Customization = $Result.DefaultSelection<Prisma.$CustomizationPayload>
/**
 * Model FranchiseCustomization
 * 
 */
export type FranchiseCustomization = $Result.DefaultSelection<Prisma.$FranchiseCustomizationPayload>
/**
 * Model Integration
 * 
 */
export type Integration = $Result.DefaultSelection<Prisma.$IntegrationPayload>
/**
 * Model FranchiseIntegration
 * 
 */
export type FranchiseIntegration = $Result.DefaultSelection<Prisma.$FranchiseIntegrationPayload>
/**
 * Model FranchiseNote
 * 
 */
export type FranchiseNote = $Result.DefaultSelection<Prisma.$FranchiseNotePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  ADMIN: 'ADMIN',
  CONSULTA: 'CONSULTA'
};

export type Role = (typeof Role)[keyof typeof Role]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Analysts
 * const analysts = await prisma.analyst.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Analysts
   * const analysts = await prisma.analyst.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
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
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.analyst`: Exposes CRUD operations for the **Analyst** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Analysts
    * const analysts = await prisma.analyst.findMany()
    * ```
    */
  get analyst(): Prisma.AnalystDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.franchise`: Exposes CRUD operations for the **Franchise** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Franchises
    * const franchises = await prisma.franchise.findMany()
    * ```
    */
  get franchise(): Prisma.FranchiseDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.franchiseResponsibility`: Exposes CRUD operations for the **FranchiseResponsibility** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FranchiseResponsibilities
    * const franchiseResponsibilities = await prisma.franchiseResponsibility.findMany()
    * ```
    */
  get franchiseResponsibility(): Prisma.FranchiseResponsibilityDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.franchiseContact`: Exposes CRUD operations for the **FranchiseContact** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FranchiseContacts
    * const franchiseContacts = await prisma.franchiseContact.findMany()
    * ```
    */
  get franchiseContact(): Prisma.FranchiseContactDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.businessRule`: Exposes CRUD operations for the **BusinessRule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BusinessRules
    * const businessRules = await prisma.businessRule.findMany()
    * ```
    */
  get businessRule(): Prisma.BusinessRuleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.document`: Exposes CRUD operations for the **Document** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Documents
    * const documents = await prisma.document.findMany()
    * ```
    */
  get document(): Prisma.DocumentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.customization`: Exposes CRUD operations for the **Customization** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Customizations
    * const customizations = await prisma.customization.findMany()
    * ```
    */
  get customization(): Prisma.CustomizationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.franchiseCustomization`: Exposes CRUD operations for the **FranchiseCustomization** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FranchiseCustomizations
    * const franchiseCustomizations = await prisma.franchiseCustomization.findMany()
    * ```
    */
  get franchiseCustomization(): Prisma.FranchiseCustomizationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.integration`: Exposes CRUD operations for the **Integration** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Integrations
    * const integrations = await prisma.integration.findMany()
    * ```
    */
  get integration(): Prisma.IntegrationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.franchiseIntegration`: Exposes CRUD operations for the **FranchiseIntegration** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FranchiseIntegrations
    * const franchiseIntegrations = await prisma.franchiseIntegration.findMany()
    * ```
    */
  get franchiseIntegration(): Prisma.FranchiseIntegrationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.franchiseNote`: Exposes CRUD operations for the **FranchiseNote** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FranchiseNotes
    * const franchiseNotes = await prisma.franchiseNote.findMany()
    * ```
    */
  get franchiseNote(): Prisma.FranchiseNoteDelegate<ExtArgs, ClientOptions>;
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
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.5.0
   * Query Engine version: 280c870be64f457428992c43c1f6d557fab6e29e
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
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
    Analyst: 'Analyst',
    Franchise: 'Franchise',
    FranchiseResponsibility: 'FranchiseResponsibility',
    FranchiseContact: 'FranchiseContact',
    BusinessRule: 'BusinessRule',
    Document: 'Document',
    Customization: 'Customization',
    FranchiseCustomization: 'FranchiseCustomization',
    Integration: 'Integration',
    FranchiseIntegration: 'FranchiseIntegration',
    FranchiseNote: 'FranchiseNote'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "analyst" | "franchise" | "franchiseResponsibility" | "franchiseContact" | "businessRule" | "document" | "customization" | "franchiseCustomization" | "integration" | "franchiseIntegration" | "franchiseNote"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Analyst: {
        payload: Prisma.$AnalystPayload<ExtArgs>
        fields: Prisma.AnalystFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnalystFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnalystFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload>
          }
          findFirst: {
            args: Prisma.AnalystFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnalystFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload>
          }
          findMany: {
            args: Prisma.AnalystFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload>[]
          }
          create: {
            args: Prisma.AnalystCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload>
          }
          createMany: {
            args: Prisma.AnalystCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnalystCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload>[]
          }
          delete: {
            args: Prisma.AnalystDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload>
          }
          update: {
            args: Prisma.AnalystUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload>
          }
          deleteMany: {
            args: Prisma.AnalystDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnalystUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnalystUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload>[]
          }
          upsert: {
            args: Prisma.AnalystUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalystPayload>
          }
          aggregate: {
            args: Prisma.AnalystAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnalyst>
          }
          groupBy: {
            args: Prisma.AnalystGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnalystGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnalystCountArgs<ExtArgs>
            result: $Utils.Optional<AnalystCountAggregateOutputType> | number
          }
        }
      }
      Franchise: {
        payload: Prisma.$FranchisePayload<ExtArgs>
        fields: Prisma.FranchiseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FranchiseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FranchiseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload>
          }
          findFirst: {
            args: Prisma.FranchiseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FranchiseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload>
          }
          findMany: {
            args: Prisma.FranchiseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload>[]
          }
          create: {
            args: Prisma.FranchiseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload>
          }
          createMany: {
            args: Prisma.FranchiseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FranchiseCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload>[]
          }
          delete: {
            args: Prisma.FranchiseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload>
          }
          update: {
            args: Prisma.FranchiseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload>
          }
          deleteMany: {
            args: Prisma.FranchiseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FranchiseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FranchiseUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload>[]
          }
          upsert: {
            args: Prisma.FranchiseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchisePayload>
          }
          aggregate: {
            args: Prisma.FranchiseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFranchise>
          }
          groupBy: {
            args: Prisma.FranchiseGroupByArgs<ExtArgs>
            result: $Utils.Optional<FranchiseGroupByOutputType>[]
          }
          count: {
            args: Prisma.FranchiseCountArgs<ExtArgs>
            result: $Utils.Optional<FranchiseCountAggregateOutputType> | number
          }
        }
      }
      FranchiseResponsibility: {
        payload: Prisma.$FranchiseResponsibilityPayload<ExtArgs>
        fields: Prisma.FranchiseResponsibilityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FranchiseResponsibilityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FranchiseResponsibilityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload>
          }
          findFirst: {
            args: Prisma.FranchiseResponsibilityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FranchiseResponsibilityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload>
          }
          findMany: {
            args: Prisma.FranchiseResponsibilityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload>[]
          }
          create: {
            args: Prisma.FranchiseResponsibilityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload>
          }
          createMany: {
            args: Prisma.FranchiseResponsibilityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FranchiseResponsibilityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload>[]
          }
          delete: {
            args: Prisma.FranchiseResponsibilityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload>
          }
          update: {
            args: Prisma.FranchiseResponsibilityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload>
          }
          deleteMany: {
            args: Prisma.FranchiseResponsibilityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FranchiseResponsibilityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FranchiseResponsibilityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload>[]
          }
          upsert: {
            args: Prisma.FranchiseResponsibilityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseResponsibilityPayload>
          }
          aggregate: {
            args: Prisma.FranchiseResponsibilityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFranchiseResponsibility>
          }
          groupBy: {
            args: Prisma.FranchiseResponsibilityGroupByArgs<ExtArgs>
            result: $Utils.Optional<FranchiseResponsibilityGroupByOutputType>[]
          }
          count: {
            args: Prisma.FranchiseResponsibilityCountArgs<ExtArgs>
            result: $Utils.Optional<FranchiseResponsibilityCountAggregateOutputType> | number
          }
        }
      }
      FranchiseContact: {
        payload: Prisma.$FranchiseContactPayload<ExtArgs>
        fields: Prisma.FranchiseContactFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FranchiseContactFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FranchiseContactFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload>
          }
          findFirst: {
            args: Prisma.FranchiseContactFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FranchiseContactFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload>
          }
          findMany: {
            args: Prisma.FranchiseContactFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload>[]
          }
          create: {
            args: Prisma.FranchiseContactCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload>
          }
          createMany: {
            args: Prisma.FranchiseContactCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FranchiseContactCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload>[]
          }
          delete: {
            args: Prisma.FranchiseContactDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload>
          }
          update: {
            args: Prisma.FranchiseContactUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload>
          }
          deleteMany: {
            args: Prisma.FranchiseContactDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FranchiseContactUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FranchiseContactUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload>[]
          }
          upsert: {
            args: Prisma.FranchiseContactUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseContactPayload>
          }
          aggregate: {
            args: Prisma.FranchiseContactAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFranchiseContact>
          }
          groupBy: {
            args: Prisma.FranchiseContactGroupByArgs<ExtArgs>
            result: $Utils.Optional<FranchiseContactGroupByOutputType>[]
          }
          count: {
            args: Prisma.FranchiseContactCountArgs<ExtArgs>
            result: $Utils.Optional<FranchiseContactCountAggregateOutputType> | number
          }
        }
      }
      BusinessRule: {
        payload: Prisma.$BusinessRulePayload<ExtArgs>
        fields: Prisma.BusinessRuleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BusinessRuleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BusinessRuleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload>
          }
          findFirst: {
            args: Prisma.BusinessRuleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BusinessRuleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload>
          }
          findMany: {
            args: Prisma.BusinessRuleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload>[]
          }
          create: {
            args: Prisma.BusinessRuleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload>
          }
          createMany: {
            args: Prisma.BusinessRuleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BusinessRuleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload>[]
          }
          delete: {
            args: Prisma.BusinessRuleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload>
          }
          update: {
            args: Prisma.BusinessRuleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload>
          }
          deleteMany: {
            args: Prisma.BusinessRuleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BusinessRuleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BusinessRuleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload>[]
          }
          upsert: {
            args: Prisma.BusinessRuleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BusinessRulePayload>
          }
          aggregate: {
            args: Prisma.BusinessRuleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBusinessRule>
          }
          groupBy: {
            args: Prisma.BusinessRuleGroupByArgs<ExtArgs>
            result: $Utils.Optional<BusinessRuleGroupByOutputType>[]
          }
          count: {
            args: Prisma.BusinessRuleCountArgs<ExtArgs>
            result: $Utils.Optional<BusinessRuleCountAggregateOutputType> | number
          }
        }
      }
      Document: {
        payload: Prisma.$DocumentPayload<ExtArgs>
        fields: Prisma.DocumentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DocumentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DocumentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          findFirst: {
            args: Prisma.DocumentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DocumentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          findMany: {
            args: Prisma.DocumentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          create: {
            args: Prisma.DocumentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          createMany: {
            args: Prisma.DocumentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DocumentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          delete: {
            args: Prisma.DocumentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          update: {
            args: Prisma.DocumentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          deleteMany: {
            args: Prisma.DocumentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DocumentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DocumentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          upsert: {
            args: Prisma.DocumentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          aggregate: {
            args: Prisma.DocumentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDocument>
          }
          groupBy: {
            args: Prisma.DocumentGroupByArgs<ExtArgs>
            result: $Utils.Optional<DocumentGroupByOutputType>[]
          }
          count: {
            args: Prisma.DocumentCountArgs<ExtArgs>
            result: $Utils.Optional<DocumentCountAggregateOutputType> | number
          }
        }
      }
      Customization: {
        payload: Prisma.$CustomizationPayload<ExtArgs>
        fields: Prisma.CustomizationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CustomizationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CustomizationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload>
          }
          findFirst: {
            args: Prisma.CustomizationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CustomizationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload>
          }
          findMany: {
            args: Prisma.CustomizationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload>[]
          }
          create: {
            args: Prisma.CustomizationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload>
          }
          createMany: {
            args: Prisma.CustomizationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CustomizationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload>[]
          }
          delete: {
            args: Prisma.CustomizationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload>
          }
          update: {
            args: Prisma.CustomizationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload>
          }
          deleteMany: {
            args: Prisma.CustomizationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CustomizationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CustomizationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload>[]
          }
          upsert: {
            args: Prisma.CustomizationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomizationPayload>
          }
          aggregate: {
            args: Prisma.CustomizationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCustomization>
          }
          groupBy: {
            args: Prisma.CustomizationGroupByArgs<ExtArgs>
            result: $Utils.Optional<CustomizationGroupByOutputType>[]
          }
          count: {
            args: Prisma.CustomizationCountArgs<ExtArgs>
            result: $Utils.Optional<CustomizationCountAggregateOutputType> | number
          }
        }
      }
      FranchiseCustomization: {
        payload: Prisma.$FranchiseCustomizationPayload<ExtArgs>
        fields: Prisma.FranchiseCustomizationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FranchiseCustomizationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FranchiseCustomizationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload>
          }
          findFirst: {
            args: Prisma.FranchiseCustomizationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FranchiseCustomizationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload>
          }
          findMany: {
            args: Prisma.FranchiseCustomizationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload>[]
          }
          create: {
            args: Prisma.FranchiseCustomizationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload>
          }
          createMany: {
            args: Prisma.FranchiseCustomizationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FranchiseCustomizationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload>[]
          }
          delete: {
            args: Prisma.FranchiseCustomizationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload>
          }
          update: {
            args: Prisma.FranchiseCustomizationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload>
          }
          deleteMany: {
            args: Prisma.FranchiseCustomizationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FranchiseCustomizationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FranchiseCustomizationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload>[]
          }
          upsert: {
            args: Prisma.FranchiseCustomizationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseCustomizationPayload>
          }
          aggregate: {
            args: Prisma.FranchiseCustomizationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFranchiseCustomization>
          }
          groupBy: {
            args: Prisma.FranchiseCustomizationGroupByArgs<ExtArgs>
            result: $Utils.Optional<FranchiseCustomizationGroupByOutputType>[]
          }
          count: {
            args: Prisma.FranchiseCustomizationCountArgs<ExtArgs>
            result: $Utils.Optional<FranchiseCustomizationCountAggregateOutputType> | number
          }
        }
      }
      Integration: {
        payload: Prisma.$IntegrationPayload<ExtArgs>
        fields: Prisma.IntegrationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IntegrationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IntegrationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload>
          }
          findFirst: {
            args: Prisma.IntegrationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IntegrationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload>
          }
          findMany: {
            args: Prisma.IntegrationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload>[]
          }
          create: {
            args: Prisma.IntegrationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload>
          }
          createMany: {
            args: Prisma.IntegrationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IntegrationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload>[]
          }
          delete: {
            args: Prisma.IntegrationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload>
          }
          update: {
            args: Prisma.IntegrationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload>
          }
          deleteMany: {
            args: Prisma.IntegrationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IntegrationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IntegrationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload>[]
          }
          upsert: {
            args: Prisma.IntegrationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntegrationPayload>
          }
          aggregate: {
            args: Prisma.IntegrationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIntegration>
          }
          groupBy: {
            args: Prisma.IntegrationGroupByArgs<ExtArgs>
            result: $Utils.Optional<IntegrationGroupByOutputType>[]
          }
          count: {
            args: Prisma.IntegrationCountArgs<ExtArgs>
            result: $Utils.Optional<IntegrationCountAggregateOutputType> | number
          }
        }
      }
      FranchiseIntegration: {
        payload: Prisma.$FranchiseIntegrationPayload<ExtArgs>
        fields: Prisma.FranchiseIntegrationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FranchiseIntegrationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FranchiseIntegrationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload>
          }
          findFirst: {
            args: Prisma.FranchiseIntegrationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FranchiseIntegrationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload>
          }
          findMany: {
            args: Prisma.FranchiseIntegrationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload>[]
          }
          create: {
            args: Prisma.FranchiseIntegrationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload>
          }
          createMany: {
            args: Prisma.FranchiseIntegrationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FranchiseIntegrationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload>[]
          }
          delete: {
            args: Prisma.FranchiseIntegrationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload>
          }
          update: {
            args: Prisma.FranchiseIntegrationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload>
          }
          deleteMany: {
            args: Prisma.FranchiseIntegrationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FranchiseIntegrationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FranchiseIntegrationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload>[]
          }
          upsert: {
            args: Prisma.FranchiseIntegrationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseIntegrationPayload>
          }
          aggregate: {
            args: Prisma.FranchiseIntegrationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFranchiseIntegration>
          }
          groupBy: {
            args: Prisma.FranchiseIntegrationGroupByArgs<ExtArgs>
            result: $Utils.Optional<FranchiseIntegrationGroupByOutputType>[]
          }
          count: {
            args: Prisma.FranchiseIntegrationCountArgs<ExtArgs>
            result: $Utils.Optional<FranchiseIntegrationCountAggregateOutputType> | number
          }
        }
      }
      FranchiseNote: {
        payload: Prisma.$FranchiseNotePayload<ExtArgs>
        fields: Prisma.FranchiseNoteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FranchiseNoteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FranchiseNoteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload>
          }
          findFirst: {
            args: Prisma.FranchiseNoteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FranchiseNoteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload>
          }
          findMany: {
            args: Prisma.FranchiseNoteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload>[]
          }
          create: {
            args: Prisma.FranchiseNoteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload>
          }
          createMany: {
            args: Prisma.FranchiseNoteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FranchiseNoteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload>[]
          }
          delete: {
            args: Prisma.FranchiseNoteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload>
          }
          update: {
            args: Prisma.FranchiseNoteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload>
          }
          deleteMany: {
            args: Prisma.FranchiseNoteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FranchiseNoteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FranchiseNoteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload>[]
          }
          upsert: {
            args: Prisma.FranchiseNoteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FranchiseNotePayload>
          }
          aggregate: {
            args: Prisma.FranchiseNoteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFranchiseNote>
          }
          groupBy: {
            args: Prisma.FranchiseNoteGroupByArgs<ExtArgs>
            result: $Utils.Optional<FranchiseNoteGroupByOutputType>[]
          }
          count: {
            args: Prisma.FranchiseNoteCountArgs<ExtArgs>
            result: $Utils.Optional<FranchiseNoteCountAggregateOutputType> | number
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
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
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
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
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
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    analyst?: AnalystOmit
    franchise?: FranchiseOmit
    franchiseResponsibility?: FranchiseResponsibilityOmit
    franchiseContact?: FranchiseContactOmit
    businessRule?: BusinessRuleOmit
    document?: DocumentOmit
    customization?: CustomizationOmit
    franchiseCustomization?: FranchiseCustomizationOmit
    integration?: IntegrationOmit
    franchiseIntegration?: FranchiseIntegrationOmit
    franchiseNote?: FranchiseNoteOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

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
   * Count Type AnalystCountOutputType
   */

  export type AnalystCountOutputType = {
    mainResponsibilities: number
    backupResponsibilities: number
    authoredNotes: number
    updatedFranchises: number
    updatedContacts: number
    updatedRules: number
    updatedDocuments: number
    createdCustomizations: number
    createdIntegrations: number
  }

  export type AnalystCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mainResponsibilities?: boolean | AnalystCountOutputTypeCountMainResponsibilitiesArgs
    backupResponsibilities?: boolean | AnalystCountOutputTypeCountBackupResponsibilitiesArgs
    authoredNotes?: boolean | AnalystCountOutputTypeCountAuthoredNotesArgs
    updatedFranchises?: boolean | AnalystCountOutputTypeCountUpdatedFranchisesArgs
    updatedContacts?: boolean | AnalystCountOutputTypeCountUpdatedContactsArgs
    updatedRules?: boolean | AnalystCountOutputTypeCountUpdatedRulesArgs
    updatedDocuments?: boolean | AnalystCountOutputTypeCountUpdatedDocumentsArgs
    createdCustomizations?: boolean | AnalystCountOutputTypeCountCreatedCustomizationsArgs
    createdIntegrations?: boolean | AnalystCountOutputTypeCountCreatedIntegrationsArgs
  }

  // Custom InputTypes
  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalystCountOutputType
     */
    select?: AnalystCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeCountMainResponsibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseResponsibilityWhereInput
  }

  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeCountBackupResponsibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseResponsibilityWhereInput
  }

  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeCountAuthoredNotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseNoteWhereInput
  }

  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeCountUpdatedFranchisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseWhereInput
  }

  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeCountUpdatedContactsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseContactWhereInput
  }

  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeCountUpdatedRulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BusinessRuleWhereInput
  }

  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeCountUpdatedDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
  }

  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeCountCreatedCustomizationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CustomizationWhereInput
  }

  /**
   * AnalystCountOutputType without action
   */
  export type AnalystCountOutputTypeCountCreatedIntegrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntegrationWhereInput
  }


  /**
   * Count Type FranchiseCountOutputType
   */

  export type FranchiseCountOutputType = {
    responsibilities: number
    contacts: number
    rules: number
    documents: number
    customizations: number
    integrations: number
    notes: number
  }

  export type FranchiseCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    responsibilities?: boolean | FranchiseCountOutputTypeCountResponsibilitiesArgs
    contacts?: boolean | FranchiseCountOutputTypeCountContactsArgs
    rules?: boolean | FranchiseCountOutputTypeCountRulesArgs
    documents?: boolean | FranchiseCountOutputTypeCountDocumentsArgs
    customizations?: boolean | FranchiseCountOutputTypeCountCustomizationsArgs
    integrations?: boolean | FranchiseCountOutputTypeCountIntegrationsArgs
    notes?: boolean | FranchiseCountOutputTypeCountNotesArgs
  }

  // Custom InputTypes
  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCountOutputType
     */
    select?: FranchiseCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountResponsibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseResponsibilityWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountContactsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseContactWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountRulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BusinessRuleWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountCustomizationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseCustomizationWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountIntegrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseIntegrationWhereInput
  }

  /**
   * FranchiseCountOutputType without action
   */
  export type FranchiseCountOutputTypeCountNotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseNoteWhereInput
  }


  /**
   * Count Type BusinessRuleCountOutputType
   */

  export type BusinessRuleCountOutputType = {
    documents: number
  }

  export type BusinessRuleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    documents?: boolean | BusinessRuleCountOutputTypeCountDocumentsArgs
  }

  // Custom InputTypes
  /**
   * BusinessRuleCountOutputType without action
   */
  export type BusinessRuleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRuleCountOutputType
     */
    select?: BusinessRuleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BusinessRuleCountOutputType without action
   */
  export type BusinessRuleCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
  }


  /**
   * Count Type CustomizationCountOutputType
   */

  export type CustomizationCountOutputType = {
    franchises: number
    documents: number
  }

  export type CustomizationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchises?: boolean | CustomizationCountOutputTypeCountFranchisesArgs
    documents?: boolean | CustomizationCountOutputTypeCountDocumentsArgs
  }

  // Custom InputTypes
  /**
   * CustomizationCountOutputType without action
   */
  export type CustomizationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomizationCountOutputType
     */
    select?: CustomizationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CustomizationCountOutputType without action
   */
  export type CustomizationCountOutputTypeCountFranchisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseCustomizationWhereInput
  }

  /**
   * CustomizationCountOutputType without action
   */
  export type CustomizationCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
  }


  /**
   * Count Type IntegrationCountOutputType
   */

  export type IntegrationCountOutputType = {
    franchises: number
    documents: number
  }

  export type IntegrationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchises?: boolean | IntegrationCountOutputTypeCountFranchisesArgs
    documents?: boolean | IntegrationCountOutputTypeCountDocumentsArgs
  }

  // Custom InputTypes
  /**
   * IntegrationCountOutputType without action
   */
  export type IntegrationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntegrationCountOutputType
     */
    select?: IntegrationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * IntegrationCountOutputType without action
   */
  export type IntegrationCountOutputTypeCountFranchisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseIntegrationWhereInput
  }

  /**
   * IntegrationCountOutputType without action
   */
  export type IntegrationCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Analyst
   */

  export type AggregateAnalyst = {
    _count: AnalystCountAggregateOutputType | null
    _min: AnalystMinAggregateOutputType | null
    _max: AnalystMaxAggregateOutputType | null
  }

  export type AnalystMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    role: $Enums.Role | null
    active: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AnalystMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    role: $Enums.Role | null
    active: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AnalystCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    role: number
    active: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AnalystMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    role?: true
    active?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AnalystMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    role?: true
    active?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AnalystCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    role?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AnalystAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Analyst to aggregate.
     */
    where?: AnalystWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Analysts to fetch.
     */
    orderBy?: AnalystOrderByWithRelationInput | AnalystOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnalystWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Analysts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Analysts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Analysts
    **/
    _count?: true | AnalystCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnalystMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnalystMaxAggregateInputType
  }

  export type GetAnalystAggregateType<T extends AnalystAggregateArgs> = {
        [P in keyof T & keyof AggregateAnalyst]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnalyst[P]>
      : GetScalarType<T[P], AggregateAnalyst[P]>
  }




  export type AnalystGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalystWhereInput
    orderBy?: AnalystOrderByWithAggregationInput | AnalystOrderByWithAggregationInput[]
    by: AnalystScalarFieldEnum[] | AnalystScalarFieldEnum
    having?: AnalystScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnalystCountAggregateInputType | true
    _min?: AnalystMinAggregateInputType
    _max?: AnalystMaxAggregateInputType
  }

  export type AnalystGroupByOutputType = {
    id: string
    name: string
    email: string
    password: string
    role: $Enums.Role
    active: boolean
    createdAt: Date
    updatedAt: Date
    _count: AnalystCountAggregateOutputType | null
    _min: AnalystMinAggregateOutputType | null
    _max: AnalystMaxAggregateOutputType | null
  }

  type GetAnalystGroupByPayload<T extends AnalystGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnalystGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnalystGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnalystGroupByOutputType[P]>
            : GetScalarType<T[P], AnalystGroupByOutputType[P]>
        }
      >
    >


  export type AnalystSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mainResponsibilities?: boolean | Analyst$mainResponsibilitiesArgs<ExtArgs>
    backupResponsibilities?: boolean | Analyst$backupResponsibilitiesArgs<ExtArgs>
    authoredNotes?: boolean | Analyst$authoredNotesArgs<ExtArgs>
    updatedFranchises?: boolean | Analyst$updatedFranchisesArgs<ExtArgs>
    updatedContacts?: boolean | Analyst$updatedContactsArgs<ExtArgs>
    updatedRules?: boolean | Analyst$updatedRulesArgs<ExtArgs>
    updatedDocuments?: boolean | Analyst$updatedDocumentsArgs<ExtArgs>
    createdCustomizations?: boolean | Analyst$createdCustomizationsArgs<ExtArgs>
    createdIntegrations?: boolean | Analyst$createdIntegrationsArgs<ExtArgs>
    _count?: boolean | AnalystCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analyst"]>

  export type AnalystSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["analyst"]>

  export type AnalystSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["analyst"]>

  export type AnalystSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AnalystOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "password" | "role" | "active" | "createdAt" | "updatedAt", ExtArgs["result"]["analyst"]>
  export type AnalystInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mainResponsibilities?: boolean | Analyst$mainResponsibilitiesArgs<ExtArgs>
    backupResponsibilities?: boolean | Analyst$backupResponsibilitiesArgs<ExtArgs>
    authoredNotes?: boolean | Analyst$authoredNotesArgs<ExtArgs>
    updatedFranchises?: boolean | Analyst$updatedFranchisesArgs<ExtArgs>
    updatedContacts?: boolean | Analyst$updatedContactsArgs<ExtArgs>
    updatedRules?: boolean | Analyst$updatedRulesArgs<ExtArgs>
    updatedDocuments?: boolean | Analyst$updatedDocumentsArgs<ExtArgs>
    createdCustomizations?: boolean | Analyst$createdCustomizationsArgs<ExtArgs>
    createdIntegrations?: boolean | Analyst$createdIntegrationsArgs<ExtArgs>
    _count?: boolean | AnalystCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AnalystIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AnalystIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AnalystPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Analyst"
    objects: {
      mainResponsibilities: Prisma.$FranchiseResponsibilityPayload<ExtArgs>[]
      backupResponsibilities: Prisma.$FranchiseResponsibilityPayload<ExtArgs>[]
      authoredNotes: Prisma.$FranchiseNotePayload<ExtArgs>[]
      updatedFranchises: Prisma.$FranchisePayload<ExtArgs>[]
      updatedContacts: Prisma.$FranchiseContactPayload<ExtArgs>[]
      updatedRules: Prisma.$BusinessRulePayload<ExtArgs>[]
      updatedDocuments: Prisma.$DocumentPayload<ExtArgs>[]
      createdCustomizations: Prisma.$CustomizationPayload<ExtArgs>[]
      createdIntegrations: Prisma.$IntegrationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      email: string
      password: string
      role: $Enums.Role
      active: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["analyst"]>
    composites: {}
  }

  type AnalystGetPayload<S extends boolean | null | undefined | AnalystDefaultArgs> = $Result.GetResult<Prisma.$AnalystPayload, S>

  type AnalystCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnalystFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnalystCountAggregateInputType | true
    }

  export interface AnalystDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Analyst'], meta: { name: 'Analyst' } }
    /**
     * Find zero or one Analyst that matches the filter.
     * @param {AnalystFindUniqueArgs} args - Arguments to find a Analyst
     * @example
     * // Get one Analyst
     * const analyst = await prisma.analyst.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnalystFindUniqueArgs>(args: SelectSubset<T, AnalystFindUniqueArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Analyst that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnalystFindUniqueOrThrowArgs} args - Arguments to find a Analyst
     * @example
     * // Get one Analyst
     * const analyst = await prisma.analyst.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnalystFindUniqueOrThrowArgs>(args: SelectSubset<T, AnalystFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Analyst that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalystFindFirstArgs} args - Arguments to find a Analyst
     * @example
     * // Get one Analyst
     * const analyst = await prisma.analyst.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnalystFindFirstArgs>(args?: SelectSubset<T, AnalystFindFirstArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Analyst that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalystFindFirstOrThrowArgs} args - Arguments to find a Analyst
     * @example
     * // Get one Analyst
     * const analyst = await prisma.analyst.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnalystFindFirstOrThrowArgs>(args?: SelectSubset<T, AnalystFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Analysts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalystFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Analysts
     * const analysts = await prisma.analyst.findMany()
     * 
     * // Get first 10 Analysts
     * const analysts = await prisma.analyst.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const analystWithIdOnly = await prisma.analyst.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnalystFindManyArgs>(args?: SelectSubset<T, AnalystFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Analyst.
     * @param {AnalystCreateArgs} args - Arguments to create a Analyst.
     * @example
     * // Create one Analyst
     * const Analyst = await prisma.analyst.create({
     *   data: {
     *     // ... data to create a Analyst
     *   }
     * })
     * 
     */
    create<T extends AnalystCreateArgs>(args: SelectSubset<T, AnalystCreateArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Analysts.
     * @param {AnalystCreateManyArgs} args - Arguments to create many Analysts.
     * @example
     * // Create many Analysts
     * const analyst = await prisma.analyst.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnalystCreateManyArgs>(args?: SelectSubset<T, AnalystCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Analysts and returns the data saved in the database.
     * @param {AnalystCreateManyAndReturnArgs} args - Arguments to create many Analysts.
     * @example
     * // Create many Analysts
     * const analyst = await prisma.analyst.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Analysts and only return the `id`
     * const analystWithIdOnly = await prisma.analyst.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnalystCreateManyAndReturnArgs>(args?: SelectSubset<T, AnalystCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Analyst.
     * @param {AnalystDeleteArgs} args - Arguments to delete one Analyst.
     * @example
     * // Delete one Analyst
     * const Analyst = await prisma.analyst.delete({
     *   where: {
     *     // ... filter to delete one Analyst
     *   }
     * })
     * 
     */
    delete<T extends AnalystDeleteArgs>(args: SelectSubset<T, AnalystDeleteArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Analyst.
     * @param {AnalystUpdateArgs} args - Arguments to update one Analyst.
     * @example
     * // Update one Analyst
     * const analyst = await prisma.analyst.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnalystUpdateArgs>(args: SelectSubset<T, AnalystUpdateArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Analysts.
     * @param {AnalystDeleteManyArgs} args - Arguments to filter Analysts to delete.
     * @example
     * // Delete a few Analysts
     * const { count } = await prisma.analyst.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnalystDeleteManyArgs>(args?: SelectSubset<T, AnalystDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Analysts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalystUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Analysts
     * const analyst = await prisma.analyst.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnalystUpdateManyArgs>(args: SelectSubset<T, AnalystUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Analysts and returns the data updated in the database.
     * @param {AnalystUpdateManyAndReturnArgs} args - Arguments to update many Analysts.
     * @example
     * // Update many Analysts
     * const analyst = await prisma.analyst.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Analysts and only return the `id`
     * const analystWithIdOnly = await prisma.analyst.updateManyAndReturn({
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
    updateManyAndReturn<T extends AnalystUpdateManyAndReturnArgs>(args: SelectSubset<T, AnalystUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Analyst.
     * @param {AnalystUpsertArgs} args - Arguments to update or create a Analyst.
     * @example
     * // Update or create a Analyst
     * const analyst = await prisma.analyst.upsert({
     *   create: {
     *     // ... data to create a Analyst
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Analyst we want to update
     *   }
     * })
     */
    upsert<T extends AnalystUpsertArgs>(args: SelectSubset<T, AnalystUpsertArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Analysts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalystCountArgs} args - Arguments to filter Analysts to count.
     * @example
     * // Count the number of Analysts
     * const count = await prisma.analyst.count({
     *   where: {
     *     // ... the filter for the Analysts we want to count
     *   }
     * })
    **/
    count<T extends AnalystCountArgs>(
      args?: Subset<T, AnalystCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnalystCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Analyst.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalystAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AnalystAggregateArgs>(args: Subset<T, AnalystAggregateArgs>): Prisma.PrismaPromise<GetAnalystAggregateType<T>>

    /**
     * Group by Analyst.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalystGroupByArgs} args - Group by arguments.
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
      T extends AnalystGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnalystGroupByArgs['orderBy'] }
        : { orderBy?: AnalystGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AnalystGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalystGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Analyst model
   */
  readonly fields: AnalystFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Analyst.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnalystClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    mainResponsibilities<T extends Analyst$mainResponsibilitiesArgs<ExtArgs> = {}>(args?: Subset<T, Analyst$mainResponsibilitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    backupResponsibilities<T extends Analyst$backupResponsibilitiesArgs<ExtArgs> = {}>(args?: Subset<T, Analyst$backupResponsibilitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    authoredNotes<T extends Analyst$authoredNotesArgs<ExtArgs> = {}>(args?: Subset<T, Analyst$authoredNotesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    updatedFranchises<T extends Analyst$updatedFranchisesArgs<ExtArgs> = {}>(args?: Subset<T, Analyst$updatedFranchisesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    updatedContacts<T extends Analyst$updatedContactsArgs<ExtArgs> = {}>(args?: Subset<T, Analyst$updatedContactsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    updatedRules<T extends Analyst$updatedRulesArgs<ExtArgs> = {}>(args?: Subset<T, Analyst$updatedRulesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    updatedDocuments<T extends Analyst$updatedDocumentsArgs<ExtArgs> = {}>(args?: Subset<T, Analyst$updatedDocumentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    createdCustomizations<T extends Analyst$createdCustomizationsArgs<ExtArgs> = {}>(args?: Subset<T, Analyst$createdCustomizationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    createdIntegrations<T extends Analyst$createdIntegrationsArgs<ExtArgs> = {}>(args?: Subset<T, Analyst$createdIntegrationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Analyst model
   */
  interface AnalystFieldRefs {
    readonly id: FieldRef<"Analyst", 'String'>
    readonly name: FieldRef<"Analyst", 'String'>
    readonly email: FieldRef<"Analyst", 'String'>
    readonly password: FieldRef<"Analyst", 'String'>
    readonly role: FieldRef<"Analyst", 'Role'>
    readonly active: FieldRef<"Analyst", 'Boolean'>
    readonly createdAt: FieldRef<"Analyst", 'DateTime'>
    readonly updatedAt: FieldRef<"Analyst", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Analyst findUnique
   */
  export type AnalystFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    /**
     * Filter, which Analyst to fetch.
     */
    where: AnalystWhereUniqueInput
  }

  /**
   * Analyst findUniqueOrThrow
   */
  export type AnalystFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    /**
     * Filter, which Analyst to fetch.
     */
    where: AnalystWhereUniqueInput
  }

  /**
   * Analyst findFirst
   */
  export type AnalystFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    /**
     * Filter, which Analyst to fetch.
     */
    where?: AnalystWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Analysts to fetch.
     */
    orderBy?: AnalystOrderByWithRelationInput | AnalystOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Analysts.
     */
    cursor?: AnalystWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Analysts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Analysts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Analysts.
     */
    distinct?: AnalystScalarFieldEnum | AnalystScalarFieldEnum[]
  }

  /**
   * Analyst findFirstOrThrow
   */
  export type AnalystFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    /**
     * Filter, which Analyst to fetch.
     */
    where?: AnalystWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Analysts to fetch.
     */
    orderBy?: AnalystOrderByWithRelationInput | AnalystOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Analysts.
     */
    cursor?: AnalystWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Analysts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Analysts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Analysts.
     */
    distinct?: AnalystScalarFieldEnum | AnalystScalarFieldEnum[]
  }

  /**
   * Analyst findMany
   */
  export type AnalystFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    /**
     * Filter, which Analysts to fetch.
     */
    where?: AnalystWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Analysts to fetch.
     */
    orderBy?: AnalystOrderByWithRelationInput | AnalystOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Analysts.
     */
    cursor?: AnalystWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Analysts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Analysts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Analysts.
     */
    distinct?: AnalystScalarFieldEnum | AnalystScalarFieldEnum[]
  }

  /**
   * Analyst create
   */
  export type AnalystCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    /**
     * The data needed to create a Analyst.
     */
    data: XOR<AnalystCreateInput, AnalystUncheckedCreateInput>
  }

  /**
   * Analyst createMany
   */
  export type AnalystCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Analysts.
     */
    data: AnalystCreateManyInput | AnalystCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Analyst createManyAndReturn
   */
  export type AnalystCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * The data used to create many Analysts.
     */
    data: AnalystCreateManyInput | AnalystCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Analyst update
   */
  export type AnalystUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    /**
     * The data needed to update a Analyst.
     */
    data: XOR<AnalystUpdateInput, AnalystUncheckedUpdateInput>
    /**
     * Choose, which Analyst to update.
     */
    where: AnalystWhereUniqueInput
  }

  /**
   * Analyst updateMany
   */
  export type AnalystUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Analysts.
     */
    data: XOR<AnalystUpdateManyMutationInput, AnalystUncheckedUpdateManyInput>
    /**
     * Filter which Analysts to update
     */
    where?: AnalystWhereInput
    /**
     * Limit how many Analysts to update.
     */
    limit?: number
  }

  /**
   * Analyst updateManyAndReturn
   */
  export type AnalystUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * The data used to update Analysts.
     */
    data: XOR<AnalystUpdateManyMutationInput, AnalystUncheckedUpdateManyInput>
    /**
     * Filter which Analysts to update
     */
    where?: AnalystWhereInput
    /**
     * Limit how many Analysts to update.
     */
    limit?: number
  }

  /**
   * Analyst upsert
   */
  export type AnalystUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    /**
     * The filter to search for the Analyst to update in case it exists.
     */
    where: AnalystWhereUniqueInput
    /**
     * In case the Analyst found by the `where` argument doesn't exist, create a new Analyst with this data.
     */
    create: XOR<AnalystCreateInput, AnalystUncheckedCreateInput>
    /**
     * In case the Analyst was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnalystUpdateInput, AnalystUncheckedUpdateInput>
  }

  /**
   * Analyst delete
   */
  export type AnalystDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    /**
     * Filter which Analyst to delete.
     */
    where: AnalystWhereUniqueInput
  }

  /**
   * Analyst deleteMany
   */
  export type AnalystDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Analysts to delete
     */
    where?: AnalystWhereInput
    /**
     * Limit how many Analysts to delete.
     */
    limit?: number
  }

  /**
   * Analyst.mainResponsibilities
   */
  export type Analyst$mainResponsibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    where?: FranchiseResponsibilityWhereInput
    orderBy?: FranchiseResponsibilityOrderByWithRelationInput | FranchiseResponsibilityOrderByWithRelationInput[]
    cursor?: FranchiseResponsibilityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseResponsibilityScalarFieldEnum | FranchiseResponsibilityScalarFieldEnum[]
  }

  /**
   * Analyst.backupResponsibilities
   */
  export type Analyst$backupResponsibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    where?: FranchiseResponsibilityWhereInput
    orderBy?: FranchiseResponsibilityOrderByWithRelationInput | FranchiseResponsibilityOrderByWithRelationInput[]
    cursor?: FranchiseResponsibilityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseResponsibilityScalarFieldEnum | FranchiseResponsibilityScalarFieldEnum[]
  }

  /**
   * Analyst.authoredNotes
   */
  export type Analyst$authoredNotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    where?: FranchiseNoteWhereInput
    orderBy?: FranchiseNoteOrderByWithRelationInput | FranchiseNoteOrderByWithRelationInput[]
    cursor?: FranchiseNoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseNoteScalarFieldEnum | FranchiseNoteScalarFieldEnum[]
  }

  /**
   * Analyst.updatedFranchises
   */
  export type Analyst$updatedFranchisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    where?: FranchiseWhereInput
    orderBy?: FranchiseOrderByWithRelationInput | FranchiseOrderByWithRelationInput[]
    cursor?: FranchiseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseScalarFieldEnum | FranchiseScalarFieldEnum[]
  }

  /**
   * Analyst.updatedContacts
   */
  export type Analyst$updatedContactsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    where?: FranchiseContactWhereInput
    orderBy?: FranchiseContactOrderByWithRelationInput | FranchiseContactOrderByWithRelationInput[]
    cursor?: FranchiseContactWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseContactScalarFieldEnum | FranchiseContactScalarFieldEnum[]
  }

  /**
   * Analyst.updatedRules
   */
  export type Analyst$updatedRulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    where?: BusinessRuleWhereInput
    orderBy?: BusinessRuleOrderByWithRelationInput | BusinessRuleOrderByWithRelationInput[]
    cursor?: BusinessRuleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BusinessRuleScalarFieldEnum | BusinessRuleScalarFieldEnum[]
  }

  /**
   * Analyst.updatedDocuments
   */
  export type Analyst$updatedDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    cursor?: DocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Analyst.createdCustomizations
   */
  export type Analyst$createdCustomizationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    where?: CustomizationWhereInput
    orderBy?: CustomizationOrderByWithRelationInput | CustomizationOrderByWithRelationInput[]
    cursor?: CustomizationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CustomizationScalarFieldEnum | CustomizationScalarFieldEnum[]
  }

  /**
   * Analyst.createdIntegrations
   */
  export type Analyst$createdIntegrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    where?: IntegrationWhereInput
    orderBy?: IntegrationOrderByWithRelationInput | IntegrationOrderByWithRelationInput[]
    cursor?: IntegrationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IntegrationScalarFieldEnum | IntegrationScalarFieldEnum[]
  }

  /**
   * Analyst without action
   */
  export type AnalystDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
  }


  /**
   * Model Franchise
   */

  export type AggregateFranchise = {
    _count: FranchiseCountAggregateOutputType | null
    _min: FranchiseMinAggregateOutputType | null
    _max: FranchiseMaxAggregateOutputType | null
  }

  export type FranchiseMinAggregateOutputType = {
    id: string | null
    name: string | null
    specialService: boolean | null
    active: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    updatedById: string | null
  }

  export type FranchiseMaxAggregateOutputType = {
    id: string | null
    name: string | null
    specialService: boolean | null
    active: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    updatedById: string | null
  }

  export type FranchiseCountAggregateOutputType = {
    id: number
    name: number
    specialService: number
    active: number
    createdAt: number
    updatedAt: number
    updatedById: number
    _all: number
  }


  export type FranchiseMinAggregateInputType = {
    id?: true
    name?: true
    specialService?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    updatedById?: true
  }

  export type FranchiseMaxAggregateInputType = {
    id?: true
    name?: true
    specialService?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    updatedById?: true
  }

  export type FranchiseCountAggregateInputType = {
    id?: true
    name?: true
    specialService?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    updatedById?: true
    _all?: true
  }

  export type FranchiseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Franchise to aggregate.
     */
    where?: FranchiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Franchises to fetch.
     */
    orderBy?: FranchiseOrderByWithRelationInput | FranchiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FranchiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Franchises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Franchises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Franchises
    **/
    _count?: true | FranchiseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FranchiseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FranchiseMaxAggregateInputType
  }

  export type GetFranchiseAggregateType<T extends FranchiseAggregateArgs> = {
        [P in keyof T & keyof AggregateFranchise]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFranchise[P]>
      : GetScalarType<T[P], AggregateFranchise[P]>
  }




  export type FranchiseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseWhereInput
    orderBy?: FranchiseOrderByWithAggregationInput | FranchiseOrderByWithAggregationInput[]
    by: FranchiseScalarFieldEnum[] | FranchiseScalarFieldEnum
    having?: FranchiseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FranchiseCountAggregateInputType | true
    _min?: FranchiseMinAggregateInputType
    _max?: FranchiseMaxAggregateInputType
  }

  export type FranchiseGroupByOutputType = {
    id: string
    name: string
    specialService: boolean
    active: boolean
    createdAt: Date
    updatedAt: Date
    updatedById: string | null
    _count: FranchiseCountAggregateOutputType | null
    _min: FranchiseMinAggregateOutputType | null
    _max: FranchiseMaxAggregateOutputType | null
  }

  type GetFranchiseGroupByPayload<T extends FranchiseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FranchiseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FranchiseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FranchiseGroupByOutputType[P]>
            : GetScalarType<T[P], FranchiseGroupByOutputType[P]>
        }
      >
    >


  export type FranchiseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    specialService?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | Franchise$lastUpdatedByArgs<ExtArgs>
    responsibilities?: boolean | Franchise$responsibilitiesArgs<ExtArgs>
    contacts?: boolean | Franchise$contactsArgs<ExtArgs>
    rules?: boolean | Franchise$rulesArgs<ExtArgs>
    documents?: boolean | Franchise$documentsArgs<ExtArgs>
    customizations?: boolean | Franchise$customizationsArgs<ExtArgs>
    integrations?: boolean | Franchise$integrationsArgs<ExtArgs>
    notes?: boolean | Franchise$notesArgs<ExtArgs>
    _count?: boolean | FranchiseCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchise"]>

  export type FranchiseSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    specialService?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | Franchise$lastUpdatedByArgs<ExtArgs>
  }, ExtArgs["result"]["franchise"]>

  export type FranchiseSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    specialService?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | Franchise$lastUpdatedByArgs<ExtArgs>
  }, ExtArgs["result"]["franchise"]>

  export type FranchiseSelectScalar = {
    id?: boolean
    name?: boolean
    specialService?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
  }

  export type FranchiseOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "specialService" | "active" | "createdAt" | "updatedAt" | "updatedById", ExtArgs["result"]["franchise"]>
  export type FranchiseInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | Franchise$lastUpdatedByArgs<ExtArgs>
    responsibilities?: boolean | Franchise$responsibilitiesArgs<ExtArgs>
    contacts?: boolean | Franchise$contactsArgs<ExtArgs>
    rules?: boolean | Franchise$rulesArgs<ExtArgs>
    documents?: boolean | Franchise$documentsArgs<ExtArgs>
    customizations?: boolean | Franchise$customizationsArgs<ExtArgs>
    integrations?: boolean | Franchise$integrationsArgs<ExtArgs>
    notes?: boolean | Franchise$notesArgs<ExtArgs>
    _count?: boolean | FranchiseCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FranchiseIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | Franchise$lastUpdatedByArgs<ExtArgs>
  }
  export type FranchiseIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | Franchise$lastUpdatedByArgs<ExtArgs>
  }

  export type $FranchisePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Franchise"
    objects: {
      lastUpdatedBy: Prisma.$AnalystPayload<ExtArgs> | null
      responsibilities: Prisma.$FranchiseResponsibilityPayload<ExtArgs>[]
      contacts: Prisma.$FranchiseContactPayload<ExtArgs>[]
      rules: Prisma.$BusinessRulePayload<ExtArgs>[]
      documents: Prisma.$DocumentPayload<ExtArgs>[]
      customizations: Prisma.$FranchiseCustomizationPayload<ExtArgs>[]
      integrations: Prisma.$FranchiseIntegrationPayload<ExtArgs>[]
      notes: Prisma.$FranchiseNotePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      specialService: boolean
      active: boolean
      createdAt: Date
      updatedAt: Date
      updatedById: string | null
    }, ExtArgs["result"]["franchise"]>
    composites: {}
  }

  type FranchiseGetPayload<S extends boolean | null | undefined | FranchiseDefaultArgs> = $Result.GetResult<Prisma.$FranchisePayload, S>

  type FranchiseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FranchiseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FranchiseCountAggregateInputType | true
    }

  export interface FranchiseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Franchise'], meta: { name: 'Franchise' } }
    /**
     * Find zero or one Franchise that matches the filter.
     * @param {FranchiseFindUniqueArgs} args - Arguments to find a Franchise
     * @example
     * // Get one Franchise
     * const franchise = await prisma.franchise.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FranchiseFindUniqueArgs>(args: SelectSubset<T, FranchiseFindUniqueArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Franchise that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FranchiseFindUniqueOrThrowArgs} args - Arguments to find a Franchise
     * @example
     * // Get one Franchise
     * const franchise = await prisma.franchise.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FranchiseFindUniqueOrThrowArgs>(args: SelectSubset<T, FranchiseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Franchise that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseFindFirstArgs} args - Arguments to find a Franchise
     * @example
     * // Get one Franchise
     * const franchise = await prisma.franchise.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FranchiseFindFirstArgs>(args?: SelectSubset<T, FranchiseFindFirstArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Franchise that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseFindFirstOrThrowArgs} args - Arguments to find a Franchise
     * @example
     * // Get one Franchise
     * const franchise = await prisma.franchise.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FranchiseFindFirstOrThrowArgs>(args?: SelectSubset<T, FranchiseFindFirstOrThrowArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Franchises that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Franchises
     * const franchises = await prisma.franchise.findMany()
     * 
     * // Get first 10 Franchises
     * const franchises = await prisma.franchise.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const franchiseWithIdOnly = await prisma.franchise.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FranchiseFindManyArgs>(args?: SelectSubset<T, FranchiseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Franchise.
     * @param {FranchiseCreateArgs} args - Arguments to create a Franchise.
     * @example
     * // Create one Franchise
     * const Franchise = await prisma.franchise.create({
     *   data: {
     *     // ... data to create a Franchise
     *   }
     * })
     * 
     */
    create<T extends FranchiseCreateArgs>(args: SelectSubset<T, FranchiseCreateArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Franchises.
     * @param {FranchiseCreateManyArgs} args - Arguments to create many Franchises.
     * @example
     * // Create many Franchises
     * const franchise = await prisma.franchise.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FranchiseCreateManyArgs>(args?: SelectSubset<T, FranchiseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Franchises and returns the data saved in the database.
     * @param {FranchiseCreateManyAndReturnArgs} args - Arguments to create many Franchises.
     * @example
     * // Create many Franchises
     * const franchise = await prisma.franchise.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Franchises and only return the `id`
     * const franchiseWithIdOnly = await prisma.franchise.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FranchiseCreateManyAndReturnArgs>(args?: SelectSubset<T, FranchiseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Franchise.
     * @param {FranchiseDeleteArgs} args - Arguments to delete one Franchise.
     * @example
     * // Delete one Franchise
     * const Franchise = await prisma.franchise.delete({
     *   where: {
     *     // ... filter to delete one Franchise
     *   }
     * })
     * 
     */
    delete<T extends FranchiseDeleteArgs>(args: SelectSubset<T, FranchiseDeleteArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Franchise.
     * @param {FranchiseUpdateArgs} args - Arguments to update one Franchise.
     * @example
     * // Update one Franchise
     * const franchise = await prisma.franchise.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FranchiseUpdateArgs>(args: SelectSubset<T, FranchiseUpdateArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Franchises.
     * @param {FranchiseDeleteManyArgs} args - Arguments to filter Franchises to delete.
     * @example
     * // Delete a few Franchises
     * const { count } = await prisma.franchise.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FranchiseDeleteManyArgs>(args?: SelectSubset<T, FranchiseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Franchises.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Franchises
     * const franchise = await prisma.franchise.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FranchiseUpdateManyArgs>(args: SelectSubset<T, FranchiseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Franchises and returns the data updated in the database.
     * @param {FranchiseUpdateManyAndReturnArgs} args - Arguments to update many Franchises.
     * @example
     * // Update many Franchises
     * const franchise = await prisma.franchise.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Franchises and only return the `id`
     * const franchiseWithIdOnly = await prisma.franchise.updateManyAndReturn({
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
    updateManyAndReturn<T extends FranchiseUpdateManyAndReturnArgs>(args: SelectSubset<T, FranchiseUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Franchise.
     * @param {FranchiseUpsertArgs} args - Arguments to update or create a Franchise.
     * @example
     * // Update or create a Franchise
     * const franchise = await prisma.franchise.upsert({
     *   create: {
     *     // ... data to create a Franchise
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Franchise we want to update
     *   }
     * })
     */
    upsert<T extends FranchiseUpsertArgs>(args: SelectSubset<T, FranchiseUpsertArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Franchises.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseCountArgs} args - Arguments to filter Franchises to count.
     * @example
     * // Count the number of Franchises
     * const count = await prisma.franchise.count({
     *   where: {
     *     // ... the filter for the Franchises we want to count
     *   }
     * })
    **/
    count<T extends FranchiseCountArgs>(
      args?: Subset<T, FranchiseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FranchiseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Franchise.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FranchiseAggregateArgs>(args: Subset<T, FranchiseAggregateArgs>): Prisma.PrismaPromise<GetFranchiseAggregateType<T>>

    /**
     * Group by Franchise.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseGroupByArgs} args - Group by arguments.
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
      T extends FranchiseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FranchiseGroupByArgs['orderBy'] }
        : { orderBy?: FranchiseGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FranchiseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFranchiseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Franchise model
   */
  readonly fields: FranchiseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Franchise.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FranchiseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    lastUpdatedBy<T extends Franchise$lastUpdatedByArgs<ExtArgs> = {}>(args?: Subset<T, Franchise$lastUpdatedByArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    responsibilities<T extends Franchise$responsibilitiesArgs<ExtArgs> = {}>(args?: Subset<T, Franchise$responsibilitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    contacts<T extends Franchise$contactsArgs<ExtArgs> = {}>(args?: Subset<T, Franchise$contactsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    rules<T extends Franchise$rulesArgs<ExtArgs> = {}>(args?: Subset<T, Franchise$rulesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    documents<T extends Franchise$documentsArgs<ExtArgs> = {}>(args?: Subset<T, Franchise$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    customizations<T extends Franchise$customizationsArgs<ExtArgs> = {}>(args?: Subset<T, Franchise$customizationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    integrations<T extends Franchise$integrationsArgs<ExtArgs> = {}>(args?: Subset<T, Franchise$integrationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notes<T extends Franchise$notesArgs<ExtArgs> = {}>(args?: Subset<T, Franchise$notesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Franchise model
   */
  interface FranchiseFieldRefs {
    readonly id: FieldRef<"Franchise", 'String'>
    readonly name: FieldRef<"Franchise", 'String'>
    readonly specialService: FieldRef<"Franchise", 'Boolean'>
    readonly active: FieldRef<"Franchise", 'Boolean'>
    readonly createdAt: FieldRef<"Franchise", 'DateTime'>
    readonly updatedAt: FieldRef<"Franchise", 'DateTime'>
    readonly updatedById: FieldRef<"Franchise", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Franchise findUnique
   */
  export type FranchiseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    /**
     * Filter, which Franchise to fetch.
     */
    where: FranchiseWhereUniqueInput
  }

  /**
   * Franchise findUniqueOrThrow
   */
  export type FranchiseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    /**
     * Filter, which Franchise to fetch.
     */
    where: FranchiseWhereUniqueInput
  }

  /**
   * Franchise findFirst
   */
  export type FranchiseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    /**
     * Filter, which Franchise to fetch.
     */
    where?: FranchiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Franchises to fetch.
     */
    orderBy?: FranchiseOrderByWithRelationInput | FranchiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Franchises.
     */
    cursor?: FranchiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Franchises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Franchises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Franchises.
     */
    distinct?: FranchiseScalarFieldEnum | FranchiseScalarFieldEnum[]
  }

  /**
   * Franchise findFirstOrThrow
   */
  export type FranchiseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    /**
     * Filter, which Franchise to fetch.
     */
    where?: FranchiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Franchises to fetch.
     */
    orderBy?: FranchiseOrderByWithRelationInput | FranchiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Franchises.
     */
    cursor?: FranchiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Franchises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Franchises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Franchises.
     */
    distinct?: FranchiseScalarFieldEnum | FranchiseScalarFieldEnum[]
  }

  /**
   * Franchise findMany
   */
  export type FranchiseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    /**
     * Filter, which Franchises to fetch.
     */
    where?: FranchiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Franchises to fetch.
     */
    orderBy?: FranchiseOrderByWithRelationInput | FranchiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Franchises.
     */
    cursor?: FranchiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Franchises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Franchises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Franchises.
     */
    distinct?: FranchiseScalarFieldEnum | FranchiseScalarFieldEnum[]
  }

  /**
   * Franchise create
   */
  export type FranchiseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    /**
     * The data needed to create a Franchise.
     */
    data: XOR<FranchiseCreateInput, FranchiseUncheckedCreateInput>
  }

  /**
   * Franchise createMany
   */
  export type FranchiseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Franchises.
     */
    data: FranchiseCreateManyInput | FranchiseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Franchise createManyAndReturn
   */
  export type FranchiseCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * The data used to create many Franchises.
     */
    data: FranchiseCreateManyInput | FranchiseCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Franchise update
   */
  export type FranchiseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    /**
     * The data needed to update a Franchise.
     */
    data: XOR<FranchiseUpdateInput, FranchiseUncheckedUpdateInput>
    /**
     * Choose, which Franchise to update.
     */
    where: FranchiseWhereUniqueInput
  }

  /**
   * Franchise updateMany
   */
  export type FranchiseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Franchises.
     */
    data: XOR<FranchiseUpdateManyMutationInput, FranchiseUncheckedUpdateManyInput>
    /**
     * Filter which Franchises to update
     */
    where?: FranchiseWhereInput
    /**
     * Limit how many Franchises to update.
     */
    limit?: number
  }

  /**
   * Franchise updateManyAndReturn
   */
  export type FranchiseUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * The data used to update Franchises.
     */
    data: XOR<FranchiseUpdateManyMutationInput, FranchiseUncheckedUpdateManyInput>
    /**
     * Filter which Franchises to update
     */
    where?: FranchiseWhereInput
    /**
     * Limit how many Franchises to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Franchise upsert
   */
  export type FranchiseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    /**
     * The filter to search for the Franchise to update in case it exists.
     */
    where: FranchiseWhereUniqueInput
    /**
     * In case the Franchise found by the `where` argument doesn't exist, create a new Franchise with this data.
     */
    create: XOR<FranchiseCreateInput, FranchiseUncheckedCreateInput>
    /**
     * In case the Franchise was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FranchiseUpdateInput, FranchiseUncheckedUpdateInput>
  }

  /**
   * Franchise delete
   */
  export type FranchiseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
    /**
     * Filter which Franchise to delete.
     */
    where: FranchiseWhereUniqueInput
  }

  /**
   * Franchise deleteMany
   */
  export type FranchiseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Franchises to delete
     */
    where?: FranchiseWhereInput
    /**
     * Limit how many Franchises to delete.
     */
    limit?: number
  }

  /**
   * Franchise.lastUpdatedBy
   */
  export type Franchise$lastUpdatedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    where?: AnalystWhereInput
  }

  /**
   * Franchise.responsibilities
   */
  export type Franchise$responsibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    where?: FranchiseResponsibilityWhereInput
    orderBy?: FranchiseResponsibilityOrderByWithRelationInput | FranchiseResponsibilityOrderByWithRelationInput[]
    cursor?: FranchiseResponsibilityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseResponsibilityScalarFieldEnum | FranchiseResponsibilityScalarFieldEnum[]
  }

  /**
   * Franchise.contacts
   */
  export type Franchise$contactsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    where?: FranchiseContactWhereInput
    orderBy?: FranchiseContactOrderByWithRelationInput | FranchiseContactOrderByWithRelationInput[]
    cursor?: FranchiseContactWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseContactScalarFieldEnum | FranchiseContactScalarFieldEnum[]
  }

  /**
   * Franchise.rules
   */
  export type Franchise$rulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    where?: BusinessRuleWhereInput
    orderBy?: BusinessRuleOrderByWithRelationInput | BusinessRuleOrderByWithRelationInput[]
    cursor?: BusinessRuleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BusinessRuleScalarFieldEnum | BusinessRuleScalarFieldEnum[]
  }

  /**
   * Franchise.documents
   */
  export type Franchise$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    cursor?: DocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Franchise.customizations
   */
  export type Franchise$customizationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    where?: FranchiseCustomizationWhereInput
    orderBy?: FranchiseCustomizationOrderByWithRelationInput | FranchiseCustomizationOrderByWithRelationInput[]
    cursor?: FranchiseCustomizationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseCustomizationScalarFieldEnum | FranchiseCustomizationScalarFieldEnum[]
  }

  /**
   * Franchise.integrations
   */
  export type Franchise$integrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    where?: FranchiseIntegrationWhereInput
    orderBy?: FranchiseIntegrationOrderByWithRelationInput | FranchiseIntegrationOrderByWithRelationInput[]
    cursor?: FranchiseIntegrationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseIntegrationScalarFieldEnum | FranchiseIntegrationScalarFieldEnum[]
  }

  /**
   * Franchise.notes
   */
  export type Franchise$notesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    where?: FranchiseNoteWhereInput
    orderBy?: FranchiseNoteOrderByWithRelationInput | FranchiseNoteOrderByWithRelationInput[]
    cursor?: FranchiseNoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseNoteScalarFieldEnum | FranchiseNoteScalarFieldEnum[]
  }

  /**
   * Franchise without action
   */
  export type FranchiseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Franchise
     */
    select?: FranchiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Franchise
     */
    omit?: FranchiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseInclude<ExtArgs> | null
  }


  /**
   * Model FranchiseResponsibility
   */

  export type AggregateFranchiseResponsibility = {
    _count: FranchiseResponsibilityCountAggregateOutputType | null
    _min: FranchiseResponsibilityMinAggregateOutputType | null
    _max: FranchiseResponsibilityMaxAggregateOutputType | null
  }

  export type FranchiseResponsibilityMinAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    mainAnalystId: string | null
    backupAnalystId: string | null
    startDate: Date | null
    endDate: Date | null
    active: boolean | null
    updatedAt: Date | null
  }

  export type FranchiseResponsibilityMaxAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    mainAnalystId: string | null
    backupAnalystId: string | null
    startDate: Date | null
    endDate: Date | null
    active: boolean | null
    updatedAt: Date | null
  }

  export type FranchiseResponsibilityCountAggregateOutputType = {
    id: number
    franchiseId: number
    mainAnalystId: number
    backupAnalystId: number
    startDate: number
    endDate: number
    active: number
    updatedAt: number
    _all: number
  }


  export type FranchiseResponsibilityMinAggregateInputType = {
    id?: true
    franchiseId?: true
    mainAnalystId?: true
    backupAnalystId?: true
    startDate?: true
    endDate?: true
    active?: true
    updatedAt?: true
  }

  export type FranchiseResponsibilityMaxAggregateInputType = {
    id?: true
    franchiseId?: true
    mainAnalystId?: true
    backupAnalystId?: true
    startDate?: true
    endDate?: true
    active?: true
    updatedAt?: true
  }

  export type FranchiseResponsibilityCountAggregateInputType = {
    id?: true
    franchiseId?: true
    mainAnalystId?: true
    backupAnalystId?: true
    startDate?: true
    endDate?: true
    active?: true
    updatedAt?: true
    _all?: true
  }

  export type FranchiseResponsibilityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseResponsibility to aggregate.
     */
    where?: FranchiseResponsibilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseResponsibilities to fetch.
     */
    orderBy?: FranchiseResponsibilityOrderByWithRelationInput | FranchiseResponsibilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FranchiseResponsibilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseResponsibilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseResponsibilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FranchiseResponsibilities
    **/
    _count?: true | FranchiseResponsibilityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FranchiseResponsibilityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FranchiseResponsibilityMaxAggregateInputType
  }

  export type GetFranchiseResponsibilityAggregateType<T extends FranchiseResponsibilityAggregateArgs> = {
        [P in keyof T & keyof AggregateFranchiseResponsibility]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFranchiseResponsibility[P]>
      : GetScalarType<T[P], AggregateFranchiseResponsibility[P]>
  }




  export type FranchiseResponsibilityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseResponsibilityWhereInput
    orderBy?: FranchiseResponsibilityOrderByWithAggregationInput | FranchiseResponsibilityOrderByWithAggregationInput[]
    by: FranchiseResponsibilityScalarFieldEnum[] | FranchiseResponsibilityScalarFieldEnum
    having?: FranchiseResponsibilityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FranchiseResponsibilityCountAggregateInputType | true
    _min?: FranchiseResponsibilityMinAggregateInputType
    _max?: FranchiseResponsibilityMaxAggregateInputType
  }

  export type FranchiseResponsibilityGroupByOutputType = {
    id: string
    franchiseId: string
    mainAnalystId: string
    backupAnalystId: string | null
    startDate: Date
    endDate: Date | null
    active: boolean
    updatedAt: Date
    _count: FranchiseResponsibilityCountAggregateOutputType | null
    _min: FranchiseResponsibilityMinAggregateOutputType | null
    _max: FranchiseResponsibilityMaxAggregateOutputType | null
  }

  type GetFranchiseResponsibilityGroupByPayload<T extends FranchiseResponsibilityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FranchiseResponsibilityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FranchiseResponsibilityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FranchiseResponsibilityGroupByOutputType[P]>
            : GetScalarType<T[P], FranchiseResponsibilityGroupByOutputType[P]>
        }
      >
    >


  export type FranchiseResponsibilitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    mainAnalystId?: boolean
    backupAnalystId?: boolean
    startDate?: boolean
    endDate?: boolean
    active?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    mainAnalyst?: boolean | AnalystDefaultArgs<ExtArgs>
    backupAnalyst?: boolean | FranchiseResponsibility$backupAnalystArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseResponsibility"]>

  export type FranchiseResponsibilitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    mainAnalystId?: boolean
    backupAnalystId?: boolean
    startDate?: boolean
    endDate?: boolean
    active?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    mainAnalyst?: boolean | AnalystDefaultArgs<ExtArgs>
    backupAnalyst?: boolean | FranchiseResponsibility$backupAnalystArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseResponsibility"]>

  export type FranchiseResponsibilitySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    mainAnalystId?: boolean
    backupAnalystId?: boolean
    startDate?: boolean
    endDate?: boolean
    active?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    mainAnalyst?: boolean | AnalystDefaultArgs<ExtArgs>
    backupAnalyst?: boolean | FranchiseResponsibility$backupAnalystArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseResponsibility"]>

  export type FranchiseResponsibilitySelectScalar = {
    id?: boolean
    franchiseId?: boolean
    mainAnalystId?: boolean
    backupAnalystId?: boolean
    startDate?: boolean
    endDate?: boolean
    active?: boolean
    updatedAt?: boolean
  }

  export type FranchiseResponsibilityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "franchiseId" | "mainAnalystId" | "backupAnalystId" | "startDate" | "endDate" | "active" | "updatedAt", ExtArgs["result"]["franchiseResponsibility"]>
  export type FranchiseResponsibilityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    mainAnalyst?: boolean | AnalystDefaultArgs<ExtArgs>
    backupAnalyst?: boolean | FranchiseResponsibility$backupAnalystArgs<ExtArgs>
  }
  export type FranchiseResponsibilityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    mainAnalyst?: boolean | AnalystDefaultArgs<ExtArgs>
    backupAnalyst?: boolean | FranchiseResponsibility$backupAnalystArgs<ExtArgs>
  }
  export type FranchiseResponsibilityIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    mainAnalyst?: boolean | AnalystDefaultArgs<ExtArgs>
    backupAnalyst?: boolean | FranchiseResponsibility$backupAnalystArgs<ExtArgs>
  }

  export type $FranchiseResponsibilityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FranchiseResponsibility"
    objects: {
      franchise: Prisma.$FranchisePayload<ExtArgs>
      mainAnalyst: Prisma.$AnalystPayload<ExtArgs>
      backupAnalyst: Prisma.$AnalystPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      franchiseId: string
      mainAnalystId: string
      backupAnalystId: string | null
      startDate: Date
      endDate: Date | null
      active: boolean
      updatedAt: Date
    }, ExtArgs["result"]["franchiseResponsibility"]>
    composites: {}
  }

  type FranchiseResponsibilityGetPayload<S extends boolean | null | undefined | FranchiseResponsibilityDefaultArgs> = $Result.GetResult<Prisma.$FranchiseResponsibilityPayload, S>

  type FranchiseResponsibilityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FranchiseResponsibilityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FranchiseResponsibilityCountAggregateInputType | true
    }

  export interface FranchiseResponsibilityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FranchiseResponsibility'], meta: { name: 'FranchiseResponsibility' } }
    /**
     * Find zero or one FranchiseResponsibility that matches the filter.
     * @param {FranchiseResponsibilityFindUniqueArgs} args - Arguments to find a FranchiseResponsibility
     * @example
     * // Get one FranchiseResponsibility
     * const franchiseResponsibility = await prisma.franchiseResponsibility.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FranchiseResponsibilityFindUniqueArgs>(args: SelectSubset<T, FranchiseResponsibilityFindUniqueArgs<ExtArgs>>): Prisma__FranchiseResponsibilityClient<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FranchiseResponsibility that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FranchiseResponsibilityFindUniqueOrThrowArgs} args - Arguments to find a FranchiseResponsibility
     * @example
     * // Get one FranchiseResponsibility
     * const franchiseResponsibility = await prisma.franchiseResponsibility.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FranchiseResponsibilityFindUniqueOrThrowArgs>(args: SelectSubset<T, FranchiseResponsibilityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FranchiseResponsibilityClient<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseResponsibility that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseResponsibilityFindFirstArgs} args - Arguments to find a FranchiseResponsibility
     * @example
     * // Get one FranchiseResponsibility
     * const franchiseResponsibility = await prisma.franchiseResponsibility.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FranchiseResponsibilityFindFirstArgs>(args?: SelectSubset<T, FranchiseResponsibilityFindFirstArgs<ExtArgs>>): Prisma__FranchiseResponsibilityClient<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseResponsibility that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseResponsibilityFindFirstOrThrowArgs} args - Arguments to find a FranchiseResponsibility
     * @example
     * // Get one FranchiseResponsibility
     * const franchiseResponsibility = await prisma.franchiseResponsibility.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FranchiseResponsibilityFindFirstOrThrowArgs>(args?: SelectSubset<T, FranchiseResponsibilityFindFirstOrThrowArgs<ExtArgs>>): Prisma__FranchiseResponsibilityClient<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FranchiseResponsibilities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseResponsibilityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FranchiseResponsibilities
     * const franchiseResponsibilities = await prisma.franchiseResponsibility.findMany()
     * 
     * // Get first 10 FranchiseResponsibilities
     * const franchiseResponsibilities = await prisma.franchiseResponsibility.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const franchiseResponsibilityWithIdOnly = await prisma.franchiseResponsibility.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FranchiseResponsibilityFindManyArgs>(args?: SelectSubset<T, FranchiseResponsibilityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FranchiseResponsibility.
     * @param {FranchiseResponsibilityCreateArgs} args - Arguments to create a FranchiseResponsibility.
     * @example
     * // Create one FranchiseResponsibility
     * const FranchiseResponsibility = await prisma.franchiseResponsibility.create({
     *   data: {
     *     // ... data to create a FranchiseResponsibility
     *   }
     * })
     * 
     */
    create<T extends FranchiseResponsibilityCreateArgs>(args: SelectSubset<T, FranchiseResponsibilityCreateArgs<ExtArgs>>): Prisma__FranchiseResponsibilityClient<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FranchiseResponsibilities.
     * @param {FranchiseResponsibilityCreateManyArgs} args - Arguments to create many FranchiseResponsibilities.
     * @example
     * // Create many FranchiseResponsibilities
     * const franchiseResponsibility = await prisma.franchiseResponsibility.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FranchiseResponsibilityCreateManyArgs>(args?: SelectSubset<T, FranchiseResponsibilityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FranchiseResponsibilities and returns the data saved in the database.
     * @param {FranchiseResponsibilityCreateManyAndReturnArgs} args - Arguments to create many FranchiseResponsibilities.
     * @example
     * // Create many FranchiseResponsibilities
     * const franchiseResponsibility = await prisma.franchiseResponsibility.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FranchiseResponsibilities and only return the `id`
     * const franchiseResponsibilityWithIdOnly = await prisma.franchiseResponsibility.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FranchiseResponsibilityCreateManyAndReturnArgs>(args?: SelectSubset<T, FranchiseResponsibilityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FranchiseResponsibility.
     * @param {FranchiseResponsibilityDeleteArgs} args - Arguments to delete one FranchiseResponsibility.
     * @example
     * // Delete one FranchiseResponsibility
     * const FranchiseResponsibility = await prisma.franchiseResponsibility.delete({
     *   where: {
     *     // ... filter to delete one FranchiseResponsibility
     *   }
     * })
     * 
     */
    delete<T extends FranchiseResponsibilityDeleteArgs>(args: SelectSubset<T, FranchiseResponsibilityDeleteArgs<ExtArgs>>): Prisma__FranchiseResponsibilityClient<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FranchiseResponsibility.
     * @param {FranchiseResponsibilityUpdateArgs} args - Arguments to update one FranchiseResponsibility.
     * @example
     * // Update one FranchiseResponsibility
     * const franchiseResponsibility = await prisma.franchiseResponsibility.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FranchiseResponsibilityUpdateArgs>(args: SelectSubset<T, FranchiseResponsibilityUpdateArgs<ExtArgs>>): Prisma__FranchiseResponsibilityClient<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FranchiseResponsibilities.
     * @param {FranchiseResponsibilityDeleteManyArgs} args - Arguments to filter FranchiseResponsibilities to delete.
     * @example
     * // Delete a few FranchiseResponsibilities
     * const { count } = await prisma.franchiseResponsibility.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FranchiseResponsibilityDeleteManyArgs>(args?: SelectSubset<T, FranchiseResponsibilityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseResponsibilities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseResponsibilityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FranchiseResponsibilities
     * const franchiseResponsibility = await prisma.franchiseResponsibility.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FranchiseResponsibilityUpdateManyArgs>(args: SelectSubset<T, FranchiseResponsibilityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseResponsibilities and returns the data updated in the database.
     * @param {FranchiseResponsibilityUpdateManyAndReturnArgs} args - Arguments to update many FranchiseResponsibilities.
     * @example
     * // Update many FranchiseResponsibilities
     * const franchiseResponsibility = await prisma.franchiseResponsibility.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FranchiseResponsibilities and only return the `id`
     * const franchiseResponsibilityWithIdOnly = await prisma.franchiseResponsibility.updateManyAndReturn({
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
    updateManyAndReturn<T extends FranchiseResponsibilityUpdateManyAndReturnArgs>(args: SelectSubset<T, FranchiseResponsibilityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FranchiseResponsibility.
     * @param {FranchiseResponsibilityUpsertArgs} args - Arguments to update or create a FranchiseResponsibility.
     * @example
     * // Update or create a FranchiseResponsibility
     * const franchiseResponsibility = await prisma.franchiseResponsibility.upsert({
     *   create: {
     *     // ... data to create a FranchiseResponsibility
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FranchiseResponsibility we want to update
     *   }
     * })
     */
    upsert<T extends FranchiseResponsibilityUpsertArgs>(args: SelectSubset<T, FranchiseResponsibilityUpsertArgs<ExtArgs>>): Prisma__FranchiseResponsibilityClient<$Result.GetResult<Prisma.$FranchiseResponsibilityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FranchiseResponsibilities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseResponsibilityCountArgs} args - Arguments to filter FranchiseResponsibilities to count.
     * @example
     * // Count the number of FranchiseResponsibilities
     * const count = await prisma.franchiseResponsibility.count({
     *   where: {
     *     // ... the filter for the FranchiseResponsibilities we want to count
     *   }
     * })
    **/
    count<T extends FranchiseResponsibilityCountArgs>(
      args?: Subset<T, FranchiseResponsibilityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FranchiseResponsibilityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FranchiseResponsibility.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseResponsibilityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FranchiseResponsibilityAggregateArgs>(args: Subset<T, FranchiseResponsibilityAggregateArgs>): Prisma.PrismaPromise<GetFranchiseResponsibilityAggregateType<T>>

    /**
     * Group by FranchiseResponsibility.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseResponsibilityGroupByArgs} args - Group by arguments.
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
      T extends FranchiseResponsibilityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FranchiseResponsibilityGroupByArgs['orderBy'] }
        : { orderBy?: FranchiseResponsibilityGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FranchiseResponsibilityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFranchiseResponsibilityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FranchiseResponsibility model
   */
  readonly fields: FranchiseResponsibilityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FranchiseResponsibility.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FranchiseResponsibilityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends FranchiseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FranchiseDefaultArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    mainAnalyst<T extends AnalystDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnalystDefaultArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    backupAnalyst<T extends FranchiseResponsibility$backupAnalystArgs<ExtArgs> = {}>(args?: Subset<T, FranchiseResponsibility$backupAnalystArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the FranchiseResponsibility model
   */
  interface FranchiseResponsibilityFieldRefs {
    readonly id: FieldRef<"FranchiseResponsibility", 'String'>
    readonly franchiseId: FieldRef<"FranchiseResponsibility", 'String'>
    readonly mainAnalystId: FieldRef<"FranchiseResponsibility", 'String'>
    readonly backupAnalystId: FieldRef<"FranchiseResponsibility", 'String'>
    readonly startDate: FieldRef<"FranchiseResponsibility", 'DateTime'>
    readonly endDate: FieldRef<"FranchiseResponsibility", 'DateTime'>
    readonly active: FieldRef<"FranchiseResponsibility", 'Boolean'>
    readonly updatedAt: FieldRef<"FranchiseResponsibility", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FranchiseResponsibility findUnique
   */
  export type FranchiseResponsibilityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseResponsibility to fetch.
     */
    where: FranchiseResponsibilityWhereUniqueInput
  }

  /**
   * FranchiseResponsibility findUniqueOrThrow
   */
  export type FranchiseResponsibilityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseResponsibility to fetch.
     */
    where: FranchiseResponsibilityWhereUniqueInput
  }

  /**
   * FranchiseResponsibility findFirst
   */
  export type FranchiseResponsibilityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseResponsibility to fetch.
     */
    where?: FranchiseResponsibilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseResponsibilities to fetch.
     */
    orderBy?: FranchiseResponsibilityOrderByWithRelationInput | FranchiseResponsibilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseResponsibilities.
     */
    cursor?: FranchiseResponsibilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseResponsibilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseResponsibilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseResponsibilities.
     */
    distinct?: FranchiseResponsibilityScalarFieldEnum | FranchiseResponsibilityScalarFieldEnum[]
  }

  /**
   * FranchiseResponsibility findFirstOrThrow
   */
  export type FranchiseResponsibilityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseResponsibility to fetch.
     */
    where?: FranchiseResponsibilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseResponsibilities to fetch.
     */
    orderBy?: FranchiseResponsibilityOrderByWithRelationInput | FranchiseResponsibilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseResponsibilities.
     */
    cursor?: FranchiseResponsibilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseResponsibilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseResponsibilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseResponsibilities.
     */
    distinct?: FranchiseResponsibilityScalarFieldEnum | FranchiseResponsibilityScalarFieldEnum[]
  }

  /**
   * FranchiseResponsibility findMany
   */
  export type FranchiseResponsibilityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseResponsibilities to fetch.
     */
    where?: FranchiseResponsibilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseResponsibilities to fetch.
     */
    orderBy?: FranchiseResponsibilityOrderByWithRelationInput | FranchiseResponsibilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FranchiseResponsibilities.
     */
    cursor?: FranchiseResponsibilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseResponsibilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseResponsibilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseResponsibilities.
     */
    distinct?: FranchiseResponsibilityScalarFieldEnum | FranchiseResponsibilityScalarFieldEnum[]
  }

  /**
   * FranchiseResponsibility create
   */
  export type FranchiseResponsibilityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    /**
     * The data needed to create a FranchiseResponsibility.
     */
    data: XOR<FranchiseResponsibilityCreateInput, FranchiseResponsibilityUncheckedCreateInput>
  }

  /**
   * FranchiseResponsibility createMany
   */
  export type FranchiseResponsibilityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FranchiseResponsibilities.
     */
    data: FranchiseResponsibilityCreateManyInput | FranchiseResponsibilityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FranchiseResponsibility createManyAndReturn
   */
  export type FranchiseResponsibilityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * The data used to create many FranchiseResponsibilities.
     */
    data: FranchiseResponsibilityCreateManyInput | FranchiseResponsibilityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseResponsibility update
   */
  export type FranchiseResponsibilityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    /**
     * The data needed to update a FranchiseResponsibility.
     */
    data: XOR<FranchiseResponsibilityUpdateInput, FranchiseResponsibilityUncheckedUpdateInput>
    /**
     * Choose, which FranchiseResponsibility to update.
     */
    where: FranchiseResponsibilityWhereUniqueInput
  }

  /**
   * FranchiseResponsibility updateMany
   */
  export type FranchiseResponsibilityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FranchiseResponsibilities.
     */
    data: XOR<FranchiseResponsibilityUpdateManyMutationInput, FranchiseResponsibilityUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseResponsibilities to update
     */
    where?: FranchiseResponsibilityWhereInput
    /**
     * Limit how many FranchiseResponsibilities to update.
     */
    limit?: number
  }

  /**
   * FranchiseResponsibility updateManyAndReturn
   */
  export type FranchiseResponsibilityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * The data used to update FranchiseResponsibilities.
     */
    data: XOR<FranchiseResponsibilityUpdateManyMutationInput, FranchiseResponsibilityUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseResponsibilities to update
     */
    where?: FranchiseResponsibilityWhereInput
    /**
     * Limit how many FranchiseResponsibilities to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseResponsibility upsert
   */
  export type FranchiseResponsibilityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    /**
     * The filter to search for the FranchiseResponsibility to update in case it exists.
     */
    where: FranchiseResponsibilityWhereUniqueInput
    /**
     * In case the FranchiseResponsibility found by the `where` argument doesn't exist, create a new FranchiseResponsibility with this data.
     */
    create: XOR<FranchiseResponsibilityCreateInput, FranchiseResponsibilityUncheckedCreateInput>
    /**
     * In case the FranchiseResponsibility was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FranchiseResponsibilityUpdateInput, FranchiseResponsibilityUncheckedUpdateInput>
  }

  /**
   * FranchiseResponsibility delete
   */
  export type FranchiseResponsibilityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
    /**
     * Filter which FranchiseResponsibility to delete.
     */
    where: FranchiseResponsibilityWhereUniqueInput
  }

  /**
   * FranchiseResponsibility deleteMany
   */
  export type FranchiseResponsibilityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseResponsibilities to delete
     */
    where?: FranchiseResponsibilityWhereInput
    /**
     * Limit how many FranchiseResponsibilities to delete.
     */
    limit?: number
  }

  /**
   * FranchiseResponsibility.backupAnalyst
   */
  export type FranchiseResponsibility$backupAnalystArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    where?: AnalystWhereInput
  }

  /**
   * FranchiseResponsibility without action
   */
  export type FranchiseResponsibilityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseResponsibility
     */
    select?: FranchiseResponsibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseResponsibility
     */
    omit?: FranchiseResponsibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseResponsibilityInclude<ExtArgs> | null
  }


  /**
   * Model FranchiseContact
   */

  export type AggregateFranchiseContact = {
    _count: FranchiseContactCountAggregateOutputType | null
    _min: FranchiseContactMinAggregateOutputType | null
    _max: FranchiseContactMaxAggregateOutputType | null
  }

  export type FranchiseContactMinAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    name: string | null
    email: string | null
    phone: string | null
    isMainContact: boolean | null
    active: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    updatedById: string | null
  }

  export type FranchiseContactMaxAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    name: string | null
    email: string | null
    phone: string | null
    isMainContact: boolean | null
    active: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    updatedById: string | null
  }

  export type FranchiseContactCountAggregateOutputType = {
    id: number
    franchiseId: number
    name: number
    email: number
    phone: number
    isMainContact: number
    active: number
    createdAt: number
    updatedAt: number
    updatedById: number
    _all: number
  }


  export type FranchiseContactMinAggregateInputType = {
    id?: true
    franchiseId?: true
    name?: true
    email?: true
    phone?: true
    isMainContact?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    updatedById?: true
  }

  export type FranchiseContactMaxAggregateInputType = {
    id?: true
    franchiseId?: true
    name?: true
    email?: true
    phone?: true
    isMainContact?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    updatedById?: true
  }

  export type FranchiseContactCountAggregateInputType = {
    id?: true
    franchiseId?: true
    name?: true
    email?: true
    phone?: true
    isMainContact?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    updatedById?: true
    _all?: true
  }

  export type FranchiseContactAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseContact to aggregate.
     */
    where?: FranchiseContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseContacts to fetch.
     */
    orderBy?: FranchiseContactOrderByWithRelationInput | FranchiseContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FranchiseContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FranchiseContacts
    **/
    _count?: true | FranchiseContactCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FranchiseContactMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FranchiseContactMaxAggregateInputType
  }

  export type GetFranchiseContactAggregateType<T extends FranchiseContactAggregateArgs> = {
        [P in keyof T & keyof AggregateFranchiseContact]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFranchiseContact[P]>
      : GetScalarType<T[P], AggregateFranchiseContact[P]>
  }




  export type FranchiseContactGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseContactWhereInput
    orderBy?: FranchiseContactOrderByWithAggregationInput | FranchiseContactOrderByWithAggregationInput[]
    by: FranchiseContactScalarFieldEnum[] | FranchiseContactScalarFieldEnum
    having?: FranchiseContactScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FranchiseContactCountAggregateInputType | true
    _min?: FranchiseContactMinAggregateInputType
    _max?: FranchiseContactMaxAggregateInputType
  }

  export type FranchiseContactGroupByOutputType = {
    id: string
    franchiseId: string
    name: string
    email: string | null
    phone: string | null
    isMainContact: boolean
    active: boolean
    createdAt: Date
    updatedAt: Date
    updatedById: string | null
    _count: FranchiseContactCountAggregateOutputType | null
    _min: FranchiseContactMinAggregateOutputType | null
    _max: FranchiseContactMaxAggregateOutputType | null
  }

  type GetFranchiseContactGroupByPayload<T extends FranchiseContactGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FranchiseContactGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FranchiseContactGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FranchiseContactGroupByOutputType[P]>
            : GetScalarType<T[P], FranchiseContactGroupByOutputType[P]>
        }
      >
    >


  export type FranchiseContactSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    isMainContact?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | FranchiseContact$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseContact"]>

  export type FranchiseContactSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    isMainContact?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | FranchiseContact$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseContact"]>

  export type FranchiseContactSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    isMainContact?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | FranchiseContact$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseContact"]>

  export type FranchiseContactSelectScalar = {
    id?: boolean
    franchiseId?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    isMainContact?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
  }

  export type FranchiseContactOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "franchiseId" | "name" | "email" | "phone" | "isMainContact" | "active" | "createdAt" | "updatedAt" | "updatedById", ExtArgs["result"]["franchiseContact"]>
  export type FranchiseContactInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | FranchiseContact$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }
  export type FranchiseContactIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | FranchiseContact$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }
  export type FranchiseContactIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | FranchiseContact$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }

  export type $FranchiseContactPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FranchiseContact"
    objects: {
      lastUpdatedBy: Prisma.$AnalystPayload<ExtArgs> | null
      franchise: Prisma.$FranchisePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      franchiseId: string
      name: string
      email: string | null
      phone: string | null
      isMainContact: boolean
      active: boolean
      createdAt: Date
      updatedAt: Date
      updatedById: string | null
    }, ExtArgs["result"]["franchiseContact"]>
    composites: {}
  }

  type FranchiseContactGetPayload<S extends boolean | null | undefined | FranchiseContactDefaultArgs> = $Result.GetResult<Prisma.$FranchiseContactPayload, S>

  type FranchiseContactCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FranchiseContactFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FranchiseContactCountAggregateInputType | true
    }

  export interface FranchiseContactDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FranchiseContact'], meta: { name: 'FranchiseContact' } }
    /**
     * Find zero or one FranchiseContact that matches the filter.
     * @param {FranchiseContactFindUniqueArgs} args - Arguments to find a FranchiseContact
     * @example
     * // Get one FranchiseContact
     * const franchiseContact = await prisma.franchiseContact.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FranchiseContactFindUniqueArgs>(args: SelectSubset<T, FranchiseContactFindUniqueArgs<ExtArgs>>): Prisma__FranchiseContactClient<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FranchiseContact that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FranchiseContactFindUniqueOrThrowArgs} args - Arguments to find a FranchiseContact
     * @example
     * // Get one FranchiseContact
     * const franchiseContact = await prisma.franchiseContact.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FranchiseContactFindUniqueOrThrowArgs>(args: SelectSubset<T, FranchiseContactFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FranchiseContactClient<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseContact that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseContactFindFirstArgs} args - Arguments to find a FranchiseContact
     * @example
     * // Get one FranchiseContact
     * const franchiseContact = await prisma.franchiseContact.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FranchiseContactFindFirstArgs>(args?: SelectSubset<T, FranchiseContactFindFirstArgs<ExtArgs>>): Prisma__FranchiseContactClient<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseContact that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseContactFindFirstOrThrowArgs} args - Arguments to find a FranchiseContact
     * @example
     * // Get one FranchiseContact
     * const franchiseContact = await prisma.franchiseContact.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FranchiseContactFindFirstOrThrowArgs>(args?: SelectSubset<T, FranchiseContactFindFirstOrThrowArgs<ExtArgs>>): Prisma__FranchiseContactClient<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FranchiseContacts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseContactFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FranchiseContacts
     * const franchiseContacts = await prisma.franchiseContact.findMany()
     * 
     * // Get first 10 FranchiseContacts
     * const franchiseContacts = await prisma.franchiseContact.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const franchiseContactWithIdOnly = await prisma.franchiseContact.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FranchiseContactFindManyArgs>(args?: SelectSubset<T, FranchiseContactFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FranchiseContact.
     * @param {FranchiseContactCreateArgs} args - Arguments to create a FranchiseContact.
     * @example
     * // Create one FranchiseContact
     * const FranchiseContact = await prisma.franchiseContact.create({
     *   data: {
     *     // ... data to create a FranchiseContact
     *   }
     * })
     * 
     */
    create<T extends FranchiseContactCreateArgs>(args: SelectSubset<T, FranchiseContactCreateArgs<ExtArgs>>): Prisma__FranchiseContactClient<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FranchiseContacts.
     * @param {FranchiseContactCreateManyArgs} args - Arguments to create many FranchiseContacts.
     * @example
     * // Create many FranchiseContacts
     * const franchiseContact = await prisma.franchiseContact.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FranchiseContactCreateManyArgs>(args?: SelectSubset<T, FranchiseContactCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FranchiseContacts and returns the data saved in the database.
     * @param {FranchiseContactCreateManyAndReturnArgs} args - Arguments to create many FranchiseContacts.
     * @example
     * // Create many FranchiseContacts
     * const franchiseContact = await prisma.franchiseContact.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FranchiseContacts and only return the `id`
     * const franchiseContactWithIdOnly = await prisma.franchiseContact.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FranchiseContactCreateManyAndReturnArgs>(args?: SelectSubset<T, FranchiseContactCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FranchiseContact.
     * @param {FranchiseContactDeleteArgs} args - Arguments to delete one FranchiseContact.
     * @example
     * // Delete one FranchiseContact
     * const FranchiseContact = await prisma.franchiseContact.delete({
     *   where: {
     *     // ... filter to delete one FranchiseContact
     *   }
     * })
     * 
     */
    delete<T extends FranchiseContactDeleteArgs>(args: SelectSubset<T, FranchiseContactDeleteArgs<ExtArgs>>): Prisma__FranchiseContactClient<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FranchiseContact.
     * @param {FranchiseContactUpdateArgs} args - Arguments to update one FranchiseContact.
     * @example
     * // Update one FranchiseContact
     * const franchiseContact = await prisma.franchiseContact.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FranchiseContactUpdateArgs>(args: SelectSubset<T, FranchiseContactUpdateArgs<ExtArgs>>): Prisma__FranchiseContactClient<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FranchiseContacts.
     * @param {FranchiseContactDeleteManyArgs} args - Arguments to filter FranchiseContacts to delete.
     * @example
     * // Delete a few FranchiseContacts
     * const { count } = await prisma.franchiseContact.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FranchiseContactDeleteManyArgs>(args?: SelectSubset<T, FranchiseContactDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseContacts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseContactUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FranchiseContacts
     * const franchiseContact = await prisma.franchiseContact.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FranchiseContactUpdateManyArgs>(args: SelectSubset<T, FranchiseContactUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseContacts and returns the data updated in the database.
     * @param {FranchiseContactUpdateManyAndReturnArgs} args - Arguments to update many FranchiseContacts.
     * @example
     * // Update many FranchiseContacts
     * const franchiseContact = await prisma.franchiseContact.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FranchiseContacts and only return the `id`
     * const franchiseContactWithIdOnly = await prisma.franchiseContact.updateManyAndReturn({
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
    updateManyAndReturn<T extends FranchiseContactUpdateManyAndReturnArgs>(args: SelectSubset<T, FranchiseContactUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FranchiseContact.
     * @param {FranchiseContactUpsertArgs} args - Arguments to update or create a FranchiseContact.
     * @example
     * // Update or create a FranchiseContact
     * const franchiseContact = await prisma.franchiseContact.upsert({
     *   create: {
     *     // ... data to create a FranchiseContact
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FranchiseContact we want to update
     *   }
     * })
     */
    upsert<T extends FranchiseContactUpsertArgs>(args: SelectSubset<T, FranchiseContactUpsertArgs<ExtArgs>>): Prisma__FranchiseContactClient<$Result.GetResult<Prisma.$FranchiseContactPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FranchiseContacts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseContactCountArgs} args - Arguments to filter FranchiseContacts to count.
     * @example
     * // Count the number of FranchiseContacts
     * const count = await prisma.franchiseContact.count({
     *   where: {
     *     // ... the filter for the FranchiseContacts we want to count
     *   }
     * })
    **/
    count<T extends FranchiseContactCountArgs>(
      args?: Subset<T, FranchiseContactCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FranchiseContactCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FranchiseContact.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseContactAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FranchiseContactAggregateArgs>(args: Subset<T, FranchiseContactAggregateArgs>): Prisma.PrismaPromise<GetFranchiseContactAggregateType<T>>

    /**
     * Group by FranchiseContact.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseContactGroupByArgs} args - Group by arguments.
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
      T extends FranchiseContactGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FranchiseContactGroupByArgs['orderBy'] }
        : { orderBy?: FranchiseContactGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FranchiseContactGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFranchiseContactGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FranchiseContact model
   */
  readonly fields: FranchiseContactFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FranchiseContact.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FranchiseContactClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    lastUpdatedBy<T extends FranchiseContact$lastUpdatedByArgs<ExtArgs> = {}>(args?: Subset<T, FranchiseContact$lastUpdatedByArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    franchise<T extends FranchiseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FranchiseDefaultArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the FranchiseContact model
   */
  interface FranchiseContactFieldRefs {
    readonly id: FieldRef<"FranchiseContact", 'String'>
    readonly franchiseId: FieldRef<"FranchiseContact", 'String'>
    readonly name: FieldRef<"FranchiseContact", 'String'>
    readonly email: FieldRef<"FranchiseContact", 'String'>
    readonly phone: FieldRef<"FranchiseContact", 'String'>
    readonly isMainContact: FieldRef<"FranchiseContact", 'Boolean'>
    readonly active: FieldRef<"FranchiseContact", 'Boolean'>
    readonly createdAt: FieldRef<"FranchiseContact", 'DateTime'>
    readonly updatedAt: FieldRef<"FranchiseContact", 'DateTime'>
    readonly updatedById: FieldRef<"FranchiseContact", 'String'>
  }
    

  // Custom InputTypes
  /**
   * FranchiseContact findUnique
   */
  export type FranchiseContactFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseContact to fetch.
     */
    where: FranchiseContactWhereUniqueInput
  }

  /**
   * FranchiseContact findUniqueOrThrow
   */
  export type FranchiseContactFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseContact to fetch.
     */
    where: FranchiseContactWhereUniqueInput
  }

  /**
   * FranchiseContact findFirst
   */
  export type FranchiseContactFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseContact to fetch.
     */
    where?: FranchiseContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseContacts to fetch.
     */
    orderBy?: FranchiseContactOrderByWithRelationInput | FranchiseContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseContacts.
     */
    cursor?: FranchiseContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseContacts.
     */
    distinct?: FranchiseContactScalarFieldEnum | FranchiseContactScalarFieldEnum[]
  }

  /**
   * FranchiseContact findFirstOrThrow
   */
  export type FranchiseContactFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseContact to fetch.
     */
    where?: FranchiseContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseContacts to fetch.
     */
    orderBy?: FranchiseContactOrderByWithRelationInput | FranchiseContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseContacts.
     */
    cursor?: FranchiseContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseContacts.
     */
    distinct?: FranchiseContactScalarFieldEnum | FranchiseContactScalarFieldEnum[]
  }

  /**
   * FranchiseContact findMany
   */
  export type FranchiseContactFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseContacts to fetch.
     */
    where?: FranchiseContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseContacts to fetch.
     */
    orderBy?: FranchiseContactOrderByWithRelationInput | FranchiseContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FranchiseContacts.
     */
    cursor?: FranchiseContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseContacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseContacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseContacts.
     */
    distinct?: FranchiseContactScalarFieldEnum | FranchiseContactScalarFieldEnum[]
  }

  /**
   * FranchiseContact create
   */
  export type FranchiseContactCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    /**
     * The data needed to create a FranchiseContact.
     */
    data: XOR<FranchiseContactCreateInput, FranchiseContactUncheckedCreateInput>
  }

  /**
   * FranchiseContact createMany
   */
  export type FranchiseContactCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FranchiseContacts.
     */
    data: FranchiseContactCreateManyInput | FranchiseContactCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FranchiseContact createManyAndReturn
   */
  export type FranchiseContactCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * The data used to create many FranchiseContacts.
     */
    data: FranchiseContactCreateManyInput | FranchiseContactCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseContact update
   */
  export type FranchiseContactUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    /**
     * The data needed to update a FranchiseContact.
     */
    data: XOR<FranchiseContactUpdateInput, FranchiseContactUncheckedUpdateInput>
    /**
     * Choose, which FranchiseContact to update.
     */
    where: FranchiseContactWhereUniqueInput
  }

  /**
   * FranchiseContact updateMany
   */
  export type FranchiseContactUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FranchiseContacts.
     */
    data: XOR<FranchiseContactUpdateManyMutationInput, FranchiseContactUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseContacts to update
     */
    where?: FranchiseContactWhereInput
    /**
     * Limit how many FranchiseContacts to update.
     */
    limit?: number
  }

  /**
   * FranchiseContact updateManyAndReturn
   */
  export type FranchiseContactUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * The data used to update FranchiseContacts.
     */
    data: XOR<FranchiseContactUpdateManyMutationInput, FranchiseContactUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseContacts to update
     */
    where?: FranchiseContactWhereInput
    /**
     * Limit how many FranchiseContacts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseContact upsert
   */
  export type FranchiseContactUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    /**
     * The filter to search for the FranchiseContact to update in case it exists.
     */
    where: FranchiseContactWhereUniqueInput
    /**
     * In case the FranchiseContact found by the `where` argument doesn't exist, create a new FranchiseContact with this data.
     */
    create: XOR<FranchiseContactCreateInput, FranchiseContactUncheckedCreateInput>
    /**
     * In case the FranchiseContact was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FranchiseContactUpdateInput, FranchiseContactUncheckedUpdateInput>
  }

  /**
   * FranchiseContact delete
   */
  export type FranchiseContactDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
    /**
     * Filter which FranchiseContact to delete.
     */
    where: FranchiseContactWhereUniqueInput
  }

  /**
   * FranchiseContact deleteMany
   */
  export type FranchiseContactDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseContacts to delete
     */
    where?: FranchiseContactWhereInput
    /**
     * Limit how many FranchiseContacts to delete.
     */
    limit?: number
  }

  /**
   * FranchiseContact.lastUpdatedBy
   */
  export type FranchiseContact$lastUpdatedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    where?: AnalystWhereInput
  }

  /**
   * FranchiseContact without action
   */
  export type FranchiseContactDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseContact
     */
    select?: FranchiseContactSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseContact
     */
    omit?: FranchiseContactOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseContactInclude<ExtArgs> | null
  }


  /**
   * Model BusinessRule
   */

  export type AggregateBusinessRule = {
    _count: BusinessRuleCountAggregateOutputType | null
    _min: BusinessRuleMinAggregateOutputType | null
    _max: BusinessRuleMaxAggregateOutputType | null
  }

  export type BusinessRuleMinAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    title: string | null
    category: string | null
    content: string | null
    createdAt: Date | null
    updatedAt: Date | null
    updatedById: string | null
  }

  export type BusinessRuleMaxAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    title: string | null
    category: string | null
    content: string | null
    createdAt: Date | null
    updatedAt: Date | null
    updatedById: string | null
  }

  export type BusinessRuleCountAggregateOutputType = {
    id: number
    franchiseId: number
    title: number
    category: number
    content: number
    createdAt: number
    updatedAt: number
    updatedById: number
    _all: number
  }


  export type BusinessRuleMinAggregateInputType = {
    id?: true
    franchiseId?: true
    title?: true
    category?: true
    content?: true
    createdAt?: true
    updatedAt?: true
    updatedById?: true
  }

  export type BusinessRuleMaxAggregateInputType = {
    id?: true
    franchiseId?: true
    title?: true
    category?: true
    content?: true
    createdAt?: true
    updatedAt?: true
    updatedById?: true
  }

  export type BusinessRuleCountAggregateInputType = {
    id?: true
    franchiseId?: true
    title?: true
    category?: true
    content?: true
    createdAt?: true
    updatedAt?: true
    updatedById?: true
    _all?: true
  }

  export type BusinessRuleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BusinessRule to aggregate.
     */
    where?: BusinessRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BusinessRules to fetch.
     */
    orderBy?: BusinessRuleOrderByWithRelationInput | BusinessRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BusinessRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BusinessRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BusinessRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BusinessRules
    **/
    _count?: true | BusinessRuleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BusinessRuleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BusinessRuleMaxAggregateInputType
  }

  export type GetBusinessRuleAggregateType<T extends BusinessRuleAggregateArgs> = {
        [P in keyof T & keyof AggregateBusinessRule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBusinessRule[P]>
      : GetScalarType<T[P], AggregateBusinessRule[P]>
  }




  export type BusinessRuleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BusinessRuleWhereInput
    orderBy?: BusinessRuleOrderByWithAggregationInput | BusinessRuleOrderByWithAggregationInput[]
    by: BusinessRuleScalarFieldEnum[] | BusinessRuleScalarFieldEnum
    having?: BusinessRuleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BusinessRuleCountAggregateInputType | true
    _min?: BusinessRuleMinAggregateInputType
    _max?: BusinessRuleMaxAggregateInputType
  }

  export type BusinessRuleGroupByOutputType = {
    id: string
    franchiseId: string
    title: string
    category: string | null
    content: string | null
    createdAt: Date
    updatedAt: Date
    updatedById: string | null
    _count: BusinessRuleCountAggregateOutputType | null
    _min: BusinessRuleMinAggregateOutputType | null
    _max: BusinessRuleMaxAggregateOutputType | null
  }

  type GetBusinessRuleGroupByPayload<T extends BusinessRuleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BusinessRuleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BusinessRuleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BusinessRuleGroupByOutputType[P]>
            : GetScalarType<T[P], BusinessRuleGroupByOutputType[P]>
        }
      >
    >


  export type BusinessRuleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    title?: boolean
    category?: boolean
    content?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | BusinessRule$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    documents?: boolean | BusinessRule$documentsArgs<ExtArgs>
    _count?: boolean | BusinessRuleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["businessRule"]>

  export type BusinessRuleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    title?: boolean
    category?: boolean
    content?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | BusinessRule$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["businessRule"]>

  export type BusinessRuleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    title?: boolean
    category?: boolean
    content?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | BusinessRule$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["businessRule"]>

  export type BusinessRuleSelectScalar = {
    id?: boolean
    franchiseId?: boolean
    title?: boolean
    category?: boolean
    content?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
  }

  export type BusinessRuleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "franchiseId" | "title" | "category" | "content" | "createdAt" | "updatedAt" | "updatedById", ExtArgs["result"]["businessRule"]>
  export type BusinessRuleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | BusinessRule$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    documents?: boolean | BusinessRule$documentsArgs<ExtArgs>
    _count?: boolean | BusinessRuleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BusinessRuleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | BusinessRule$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }
  export type BusinessRuleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | BusinessRule$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
  }

  export type $BusinessRulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BusinessRule"
    objects: {
      lastUpdatedBy: Prisma.$AnalystPayload<ExtArgs> | null
      franchise: Prisma.$FranchisePayload<ExtArgs>
      documents: Prisma.$DocumentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      franchiseId: string
      title: string
      category: string | null
      content: string | null
      createdAt: Date
      updatedAt: Date
      updatedById: string | null
    }, ExtArgs["result"]["businessRule"]>
    composites: {}
  }

  type BusinessRuleGetPayload<S extends boolean | null | undefined | BusinessRuleDefaultArgs> = $Result.GetResult<Prisma.$BusinessRulePayload, S>

  type BusinessRuleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BusinessRuleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BusinessRuleCountAggregateInputType | true
    }

  export interface BusinessRuleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BusinessRule'], meta: { name: 'BusinessRule' } }
    /**
     * Find zero or one BusinessRule that matches the filter.
     * @param {BusinessRuleFindUniqueArgs} args - Arguments to find a BusinessRule
     * @example
     * // Get one BusinessRule
     * const businessRule = await prisma.businessRule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BusinessRuleFindUniqueArgs>(args: SelectSubset<T, BusinessRuleFindUniqueArgs<ExtArgs>>): Prisma__BusinessRuleClient<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BusinessRule that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BusinessRuleFindUniqueOrThrowArgs} args - Arguments to find a BusinessRule
     * @example
     * // Get one BusinessRule
     * const businessRule = await prisma.businessRule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BusinessRuleFindUniqueOrThrowArgs>(args: SelectSubset<T, BusinessRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BusinessRuleClient<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BusinessRule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusinessRuleFindFirstArgs} args - Arguments to find a BusinessRule
     * @example
     * // Get one BusinessRule
     * const businessRule = await prisma.businessRule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BusinessRuleFindFirstArgs>(args?: SelectSubset<T, BusinessRuleFindFirstArgs<ExtArgs>>): Prisma__BusinessRuleClient<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BusinessRule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusinessRuleFindFirstOrThrowArgs} args - Arguments to find a BusinessRule
     * @example
     * // Get one BusinessRule
     * const businessRule = await prisma.businessRule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BusinessRuleFindFirstOrThrowArgs>(args?: SelectSubset<T, BusinessRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma__BusinessRuleClient<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BusinessRules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusinessRuleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BusinessRules
     * const businessRules = await prisma.businessRule.findMany()
     * 
     * // Get first 10 BusinessRules
     * const businessRules = await prisma.businessRule.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const businessRuleWithIdOnly = await prisma.businessRule.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BusinessRuleFindManyArgs>(args?: SelectSubset<T, BusinessRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BusinessRule.
     * @param {BusinessRuleCreateArgs} args - Arguments to create a BusinessRule.
     * @example
     * // Create one BusinessRule
     * const BusinessRule = await prisma.businessRule.create({
     *   data: {
     *     // ... data to create a BusinessRule
     *   }
     * })
     * 
     */
    create<T extends BusinessRuleCreateArgs>(args: SelectSubset<T, BusinessRuleCreateArgs<ExtArgs>>): Prisma__BusinessRuleClient<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BusinessRules.
     * @param {BusinessRuleCreateManyArgs} args - Arguments to create many BusinessRules.
     * @example
     * // Create many BusinessRules
     * const businessRule = await prisma.businessRule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BusinessRuleCreateManyArgs>(args?: SelectSubset<T, BusinessRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BusinessRules and returns the data saved in the database.
     * @param {BusinessRuleCreateManyAndReturnArgs} args - Arguments to create many BusinessRules.
     * @example
     * // Create many BusinessRules
     * const businessRule = await prisma.businessRule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BusinessRules and only return the `id`
     * const businessRuleWithIdOnly = await prisma.businessRule.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BusinessRuleCreateManyAndReturnArgs>(args?: SelectSubset<T, BusinessRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BusinessRule.
     * @param {BusinessRuleDeleteArgs} args - Arguments to delete one BusinessRule.
     * @example
     * // Delete one BusinessRule
     * const BusinessRule = await prisma.businessRule.delete({
     *   where: {
     *     // ... filter to delete one BusinessRule
     *   }
     * })
     * 
     */
    delete<T extends BusinessRuleDeleteArgs>(args: SelectSubset<T, BusinessRuleDeleteArgs<ExtArgs>>): Prisma__BusinessRuleClient<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BusinessRule.
     * @param {BusinessRuleUpdateArgs} args - Arguments to update one BusinessRule.
     * @example
     * // Update one BusinessRule
     * const businessRule = await prisma.businessRule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BusinessRuleUpdateArgs>(args: SelectSubset<T, BusinessRuleUpdateArgs<ExtArgs>>): Prisma__BusinessRuleClient<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BusinessRules.
     * @param {BusinessRuleDeleteManyArgs} args - Arguments to filter BusinessRules to delete.
     * @example
     * // Delete a few BusinessRules
     * const { count } = await prisma.businessRule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BusinessRuleDeleteManyArgs>(args?: SelectSubset<T, BusinessRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BusinessRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusinessRuleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BusinessRules
     * const businessRule = await prisma.businessRule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BusinessRuleUpdateManyArgs>(args: SelectSubset<T, BusinessRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BusinessRules and returns the data updated in the database.
     * @param {BusinessRuleUpdateManyAndReturnArgs} args - Arguments to update many BusinessRules.
     * @example
     * // Update many BusinessRules
     * const businessRule = await prisma.businessRule.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BusinessRules and only return the `id`
     * const businessRuleWithIdOnly = await prisma.businessRule.updateManyAndReturn({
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
    updateManyAndReturn<T extends BusinessRuleUpdateManyAndReturnArgs>(args: SelectSubset<T, BusinessRuleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BusinessRule.
     * @param {BusinessRuleUpsertArgs} args - Arguments to update or create a BusinessRule.
     * @example
     * // Update or create a BusinessRule
     * const businessRule = await prisma.businessRule.upsert({
     *   create: {
     *     // ... data to create a BusinessRule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BusinessRule we want to update
     *   }
     * })
     */
    upsert<T extends BusinessRuleUpsertArgs>(args: SelectSubset<T, BusinessRuleUpsertArgs<ExtArgs>>): Prisma__BusinessRuleClient<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BusinessRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusinessRuleCountArgs} args - Arguments to filter BusinessRules to count.
     * @example
     * // Count the number of BusinessRules
     * const count = await prisma.businessRule.count({
     *   where: {
     *     // ... the filter for the BusinessRules we want to count
     *   }
     * })
    **/
    count<T extends BusinessRuleCountArgs>(
      args?: Subset<T, BusinessRuleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BusinessRuleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BusinessRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusinessRuleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BusinessRuleAggregateArgs>(args: Subset<T, BusinessRuleAggregateArgs>): Prisma.PrismaPromise<GetBusinessRuleAggregateType<T>>

    /**
     * Group by BusinessRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BusinessRuleGroupByArgs} args - Group by arguments.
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
      T extends BusinessRuleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BusinessRuleGroupByArgs['orderBy'] }
        : { orderBy?: BusinessRuleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BusinessRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBusinessRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BusinessRule model
   */
  readonly fields: BusinessRuleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BusinessRule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BusinessRuleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    lastUpdatedBy<T extends BusinessRule$lastUpdatedByArgs<ExtArgs> = {}>(args?: Subset<T, BusinessRule$lastUpdatedByArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    franchise<T extends FranchiseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FranchiseDefaultArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    documents<T extends BusinessRule$documentsArgs<ExtArgs> = {}>(args?: Subset<T, BusinessRule$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the BusinessRule model
   */
  interface BusinessRuleFieldRefs {
    readonly id: FieldRef<"BusinessRule", 'String'>
    readonly franchiseId: FieldRef<"BusinessRule", 'String'>
    readonly title: FieldRef<"BusinessRule", 'String'>
    readonly category: FieldRef<"BusinessRule", 'String'>
    readonly content: FieldRef<"BusinessRule", 'String'>
    readonly createdAt: FieldRef<"BusinessRule", 'DateTime'>
    readonly updatedAt: FieldRef<"BusinessRule", 'DateTime'>
    readonly updatedById: FieldRef<"BusinessRule", 'String'>
  }
    

  // Custom InputTypes
  /**
   * BusinessRule findUnique
   */
  export type BusinessRuleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    /**
     * Filter, which BusinessRule to fetch.
     */
    where: BusinessRuleWhereUniqueInput
  }

  /**
   * BusinessRule findUniqueOrThrow
   */
  export type BusinessRuleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    /**
     * Filter, which BusinessRule to fetch.
     */
    where: BusinessRuleWhereUniqueInput
  }

  /**
   * BusinessRule findFirst
   */
  export type BusinessRuleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    /**
     * Filter, which BusinessRule to fetch.
     */
    where?: BusinessRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BusinessRules to fetch.
     */
    orderBy?: BusinessRuleOrderByWithRelationInput | BusinessRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BusinessRules.
     */
    cursor?: BusinessRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BusinessRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BusinessRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BusinessRules.
     */
    distinct?: BusinessRuleScalarFieldEnum | BusinessRuleScalarFieldEnum[]
  }

  /**
   * BusinessRule findFirstOrThrow
   */
  export type BusinessRuleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    /**
     * Filter, which BusinessRule to fetch.
     */
    where?: BusinessRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BusinessRules to fetch.
     */
    orderBy?: BusinessRuleOrderByWithRelationInput | BusinessRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BusinessRules.
     */
    cursor?: BusinessRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BusinessRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BusinessRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BusinessRules.
     */
    distinct?: BusinessRuleScalarFieldEnum | BusinessRuleScalarFieldEnum[]
  }

  /**
   * BusinessRule findMany
   */
  export type BusinessRuleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    /**
     * Filter, which BusinessRules to fetch.
     */
    where?: BusinessRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BusinessRules to fetch.
     */
    orderBy?: BusinessRuleOrderByWithRelationInput | BusinessRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BusinessRules.
     */
    cursor?: BusinessRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BusinessRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BusinessRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BusinessRules.
     */
    distinct?: BusinessRuleScalarFieldEnum | BusinessRuleScalarFieldEnum[]
  }

  /**
   * BusinessRule create
   */
  export type BusinessRuleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    /**
     * The data needed to create a BusinessRule.
     */
    data: XOR<BusinessRuleCreateInput, BusinessRuleUncheckedCreateInput>
  }

  /**
   * BusinessRule createMany
   */
  export type BusinessRuleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BusinessRules.
     */
    data: BusinessRuleCreateManyInput | BusinessRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BusinessRule createManyAndReturn
   */
  export type BusinessRuleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * The data used to create many BusinessRules.
     */
    data: BusinessRuleCreateManyInput | BusinessRuleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BusinessRule update
   */
  export type BusinessRuleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    /**
     * The data needed to update a BusinessRule.
     */
    data: XOR<BusinessRuleUpdateInput, BusinessRuleUncheckedUpdateInput>
    /**
     * Choose, which BusinessRule to update.
     */
    where: BusinessRuleWhereUniqueInput
  }

  /**
   * BusinessRule updateMany
   */
  export type BusinessRuleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BusinessRules.
     */
    data: XOR<BusinessRuleUpdateManyMutationInput, BusinessRuleUncheckedUpdateManyInput>
    /**
     * Filter which BusinessRules to update
     */
    where?: BusinessRuleWhereInput
    /**
     * Limit how many BusinessRules to update.
     */
    limit?: number
  }

  /**
   * BusinessRule updateManyAndReturn
   */
  export type BusinessRuleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * The data used to update BusinessRules.
     */
    data: XOR<BusinessRuleUpdateManyMutationInput, BusinessRuleUncheckedUpdateManyInput>
    /**
     * Filter which BusinessRules to update
     */
    where?: BusinessRuleWhereInput
    /**
     * Limit how many BusinessRules to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BusinessRule upsert
   */
  export type BusinessRuleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    /**
     * The filter to search for the BusinessRule to update in case it exists.
     */
    where: BusinessRuleWhereUniqueInput
    /**
     * In case the BusinessRule found by the `where` argument doesn't exist, create a new BusinessRule with this data.
     */
    create: XOR<BusinessRuleCreateInput, BusinessRuleUncheckedCreateInput>
    /**
     * In case the BusinessRule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BusinessRuleUpdateInput, BusinessRuleUncheckedUpdateInput>
  }

  /**
   * BusinessRule delete
   */
  export type BusinessRuleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    /**
     * Filter which BusinessRule to delete.
     */
    where: BusinessRuleWhereUniqueInput
  }

  /**
   * BusinessRule deleteMany
   */
  export type BusinessRuleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BusinessRules to delete
     */
    where?: BusinessRuleWhereInput
    /**
     * Limit how many BusinessRules to delete.
     */
    limit?: number
  }

  /**
   * BusinessRule.lastUpdatedBy
   */
  export type BusinessRule$lastUpdatedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    where?: AnalystWhereInput
  }

  /**
   * BusinessRule.documents
   */
  export type BusinessRule$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    cursor?: DocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * BusinessRule without action
   */
  export type BusinessRuleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
  }


  /**
   * Model Document
   */

  export type AggregateDocument = {
    _count: DocumentCountAggregateOutputType | null
    _avg: DocumentAvgAggregateOutputType | null
    _sum: DocumentSumAggregateOutputType | null
    _min: DocumentMinAggregateOutputType | null
    _max: DocumentMaxAggregateOutputType | null
  }

  export type DocumentAvgAggregateOutputType = {
    version: number | null
  }

  export type DocumentSumAggregateOutputType = {
    version: number | null
  }

  export type DocumentMinAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    ruleId: string | null
    customizationId: string | null
    integrationId: string | null
    filePath: string | null
    version: number | null
    uploadedAt: Date | null
    updatedAt: Date | null
    updatedById: string | null
  }

  export type DocumentMaxAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    ruleId: string | null
    customizationId: string | null
    integrationId: string | null
    filePath: string | null
    version: number | null
    uploadedAt: Date | null
    updatedAt: Date | null
    updatedById: string | null
  }

  export type DocumentCountAggregateOutputType = {
    id: number
    franchiseId: number
    ruleId: number
    customizationId: number
    integrationId: number
    filePath: number
    version: number
    uploadedAt: number
    updatedAt: number
    updatedById: number
    _all: number
  }


  export type DocumentAvgAggregateInputType = {
    version?: true
  }

  export type DocumentSumAggregateInputType = {
    version?: true
  }

  export type DocumentMinAggregateInputType = {
    id?: true
    franchiseId?: true
    ruleId?: true
    customizationId?: true
    integrationId?: true
    filePath?: true
    version?: true
    uploadedAt?: true
    updatedAt?: true
    updatedById?: true
  }

  export type DocumentMaxAggregateInputType = {
    id?: true
    franchiseId?: true
    ruleId?: true
    customizationId?: true
    integrationId?: true
    filePath?: true
    version?: true
    uploadedAt?: true
    updatedAt?: true
    updatedById?: true
  }

  export type DocumentCountAggregateInputType = {
    id?: true
    franchiseId?: true
    ruleId?: true
    customizationId?: true
    integrationId?: true
    filePath?: true
    version?: true
    uploadedAt?: true
    updatedAt?: true
    updatedById?: true
    _all?: true
  }

  export type DocumentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Document to aggregate.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Documents
    **/
    _count?: true | DocumentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DocumentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DocumentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DocumentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DocumentMaxAggregateInputType
  }

  export type GetDocumentAggregateType<T extends DocumentAggregateArgs> = {
        [P in keyof T & keyof AggregateDocument]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDocument[P]>
      : GetScalarType<T[P], AggregateDocument[P]>
  }




  export type DocumentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithAggregationInput | DocumentOrderByWithAggregationInput[]
    by: DocumentScalarFieldEnum[] | DocumentScalarFieldEnum
    having?: DocumentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DocumentCountAggregateInputType | true
    _avg?: DocumentAvgAggregateInputType
    _sum?: DocumentSumAggregateInputType
    _min?: DocumentMinAggregateInputType
    _max?: DocumentMaxAggregateInputType
  }

  export type DocumentGroupByOutputType = {
    id: string
    franchiseId: string
    ruleId: string | null
    customizationId: string | null
    integrationId: string | null
    filePath: string
    version: number
    uploadedAt: Date
    updatedAt: Date
    updatedById: string | null
    _count: DocumentCountAggregateOutputType | null
    _avg: DocumentAvgAggregateOutputType | null
    _sum: DocumentSumAggregateOutputType | null
    _min: DocumentMinAggregateOutputType | null
    _max: DocumentMaxAggregateOutputType | null
  }

  type GetDocumentGroupByPayload<T extends DocumentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DocumentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DocumentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DocumentGroupByOutputType[P]>
            : GetScalarType<T[P], DocumentGroupByOutputType[P]>
        }
      >
    >


  export type DocumentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    ruleId?: boolean
    customizationId?: boolean
    integrationId?: boolean
    filePath?: boolean
    version?: boolean
    uploadedAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | Document$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    rule?: boolean | Document$ruleArgs<ExtArgs>
    customization?: boolean | Document$customizationArgs<ExtArgs>
    integration?: boolean | Document$integrationArgs<ExtArgs>
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    ruleId?: boolean
    customizationId?: boolean
    integrationId?: boolean
    filePath?: boolean
    version?: boolean
    uploadedAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | Document$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    rule?: boolean | Document$ruleArgs<ExtArgs>
    customization?: boolean | Document$customizationArgs<ExtArgs>
    integration?: boolean | Document$integrationArgs<ExtArgs>
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    ruleId?: boolean
    customizationId?: boolean
    integrationId?: boolean
    filePath?: boolean
    version?: boolean
    uploadedAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
    lastUpdatedBy?: boolean | Document$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    rule?: boolean | Document$ruleArgs<ExtArgs>
    customization?: boolean | Document$customizationArgs<ExtArgs>
    integration?: boolean | Document$integrationArgs<ExtArgs>
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectScalar = {
    id?: boolean
    franchiseId?: boolean
    ruleId?: boolean
    customizationId?: boolean
    integrationId?: boolean
    filePath?: boolean
    version?: boolean
    uploadedAt?: boolean
    updatedAt?: boolean
    updatedById?: boolean
  }

  export type DocumentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "franchiseId" | "ruleId" | "customizationId" | "integrationId" | "filePath" | "version" | "uploadedAt" | "updatedAt" | "updatedById", ExtArgs["result"]["document"]>
  export type DocumentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | Document$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    rule?: boolean | Document$ruleArgs<ExtArgs>
    customization?: boolean | Document$customizationArgs<ExtArgs>
    integration?: boolean | Document$integrationArgs<ExtArgs>
  }
  export type DocumentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | Document$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    rule?: boolean | Document$ruleArgs<ExtArgs>
    customization?: boolean | Document$customizationArgs<ExtArgs>
    integration?: boolean | Document$integrationArgs<ExtArgs>
  }
  export type DocumentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lastUpdatedBy?: boolean | Document$lastUpdatedByArgs<ExtArgs>
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    rule?: boolean | Document$ruleArgs<ExtArgs>
    customization?: boolean | Document$customizationArgs<ExtArgs>
    integration?: boolean | Document$integrationArgs<ExtArgs>
  }

  export type $DocumentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Document"
    objects: {
      lastUpdatedBy: Prisma.$AnalystPayload<ExtArgs> | null
      franchise: Prisma.$FranchisePayload<ExtArgs>
      rule: Prisma.$BusinessRulePayload<ExtArgs> | null
      customization: Prisma.$CustomizationPayload<ExtArgs> | null
      integration: Prisma.$IntegrationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      franchiseId: string
      ruleId: string | null
      customizationId: string | null
      integrationId: string | null
      filePath: string
      version: number
      uploadedAt: Date
      updatedAt: Date
      updatedById: string | null
    }, ExtArgs["result"]["document"]>
    composites: {}
  }

  type DocumentGetPayload<S extends boolean | null | undefined | DocumentDefaultArgs> = $Result.GetResult<Prisma.$DocumentPayload, S>

  type DocumentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DocumentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DocumentCountAggregateInputType | true
    }

  export interface DocumentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Document'], meta: { name: 'Document' } }
    /**
     * Find zero or one Document that matches the filter.
     * @param {DocumentFindUniqueArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DocumentFindUniqueArgs>(args: SelectSubset<T, DocumentFindUniqueArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Document that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DocumentFindUniqueOrThrowArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DocumentFindUniqueOrThrowArgs>(args: SelectSubset<T, DocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Document that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindFirstArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DocumentFindFirstArgs>(args?: SelectSubset<T, DocumentFindFirstArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Document that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindFirstOrThrowArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DocumentFindFirstOrThrowArgs>(args?: SelectSubset<T, DocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Documents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Documents
     * const documents = await prisma.document.findMany()
     * 
     * // Get first 10 Documents
     * const documents = await prisma.document.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const documentWithIdOnly = await prisma.document.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DocumentFindManyArgs>(args?: SelectSubset<T, DocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Document.
     * @param {DocumentCreateArgs} args - Arguments to create a Document.
     * @example
     * // Create one Document
     * const Document = await prisma.document.create({
     *   data: {
     *     // ... data to create a Document
     *   }
     * })
     * 
     */
    create<T extends DocumentCreateArgs>(args: SelectSubset<T, DocumentCreateArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Documents.
     * @param {DocumentCreateManyArgs} args - Arguments to create many Documents.
     * @example
     * // Create many Documents
     * const document = await prisma.document.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DocumentCreateManyArgs>(args?: SelectSubset<T, DocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Documents and returns the data saved in the database.
     * @param {DocumentCreateManyAndReturnArgs} args - Arguments to create many Documents.
     * @example
     * // Create many Documents
     * const document = await prisma.document.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Documents and only return the `id`
     * const documentWithIdOnly = await prisma.document.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DocumentCreateManyAndReturnArgs>(args?: SelectSubset<T, DocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Document.
     * @param {DocumentDeleteArgs} args - Arguments to delete one Document.
     * @example
     * // Delete one Document
     * const Document = await prisma.document.delete({
     *   where: {
     *     // ... filter to delete one Document
     *   }
     * })
     * 
     */
    delete<T extends DocumentDeleteArgs>(args: SelectSubset<T, DocumentDeleteArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Document.
     * @param {DocumentUpdateArgs} args - Arguments to update one Document.
     * @example
     * // Update one Document
     * const document = await prisma.document.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DocumentUpdateArgs>(args: SelectSubset<T, DocumentUpdateArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Documents.
     * @param {DocumentDeleteManyArgs} args - Arguments to filter Documents to delete.
     * @example
     * // Delete a few Documents
     * const { count } = await prisma.document.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DocumentDeleteManyArgs>(args?: SelectSubset<T, DocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Documents
     * const document = await prisma.document.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DocumentUpdateManyArgs>(args: SelectSubset<T, DocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Documents and returns the data updated in the database.
     * @param {DocumentUpdateManyAndReturnArgs} args - Arguments to update many Documents.
     * @example
     * // Update many Documents
     * const document = await prisma.document.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Documents and only return the `id`
     * const documentWithIdOnly = await prisma.document.updateManyAndReturn({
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
    updateManyAndReturn<T extends DocumentUpdateManyAndReturnArgs>(args: SelectSubset<T, DocumentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Document.
     * @param {DocumentUpsertArgs} args - Arguments to update or create a Document.
     * @example
     * // Update or create a Document
     * const document = await prisma.document.upsert({
     *   create: {
     *     // ... data to create a Document
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Document we want to update
     *   }
     * })
     */
    upsert<T extends DocumentUpsertArgs>(args: SelectSubset<T, DocumentUpsertArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentCountArgs} args - Arguments to filter Documents to count.
     * @example
     * // Count the number of Documents
     * const count = await prisma.document.count({
     *   where: {
     *     // ... the filter for the Documents we want to count
     *   }
     * })
    **/
    count<T extends DocumentCountArgs>(
      args?: Subset<T, DocumentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DocumentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DocumentAggregateArgs>(args: Subset<T, DocumentAggregateArgs>): Prisma.PrismaPromise<GetDocumentAggregateType<T>>

    /**
     * Group by Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentGroupByArgs} args - Group by arguments.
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
      T extends DocumentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DocumentGroupByArgs['orderBy'] }
        : { orderBy?: DocumentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Document model
   */
  readonly fields: DocumentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Document.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DocumentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    lastUpdatedBy<T extends Document$lastUpdatedByArgs<ExtArgs> = {}>(args?: Subset<T, Document$lastUpdatedByArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    franchise<T extends FranchiseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FranchiseDefaultArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    rule<T extends Document$ruleArgs<ExtArgs> = {}>(args?: Subset<T, Document$ruleArgs<ExtArgs>>): Prisma__BusinessRuleClient<$Result.GetResult<Prisma.$BusinessRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    customization<T extends Document$customizationArgs<ExtArgs> = {}>(args?: Subset<T, Document$customizationArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    integration<T extends Document$integrationArgs<ExtArgs> = {}>(args?: Subset<T, Document$integrationArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Document model
   */
  interface DocumentFieldRefs {
    readonly id: FieldRef<"Document", 'String'>
    readonly franchiseId: FieldRef<"Document", 'String'>
    readonly ruleId: FieldRef<"Document", 'String'>
    readonly customizationId: FieldRef<"Document", 'String'>
    readonly integrationId: FieldRef<"Document", 'String'>
    readonly filePath: FieldRef<"Document", 'String'>
    readonly version: FieldRef<"Document", 'Int'>
    readonly uploadedAt: FieldRef<"Document", 'DateTime'>
    readonly updatedAt: FieldRef<"Document", 'DateTime'>
    readonly updatedById: FieldRef<"Document", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Document findUnique
   */
  export type DocumentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document findUniqueOrThrow
   */
  export type DocumentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document findFirst
   */
  export type DocumentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document findFirstOrThrow
   */
  export type DocumentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document findMany
   */
  export type DocumentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Documents to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document create
   */
  export type DocumentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The data needed to create a Document.
     */
    data: XOR<DocumentCreateInput, DocumentUncheckedCreateInput>
  }

  /**
   * Document createMany
   */
  export type DocumentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Documents.
     */
    data: DocumentCreateManyInput | DocumentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Document createManyAndReturn
   */
  export type DocumentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * The data used to create many Documents.
     */
    data: DocumentCreateManyInput | DocumentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Document update
   */
  export type DocumentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The data needed to update a Document.
     */
    data: XOR<DocumentUpdateInput, DocumentUncheckedUpdateInput>
    /**
     * Choose, which Document to update.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document updateMany
   */
  export type DocumentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Documents.
     */
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyInput>
    /**
     * Filter which Documents to update
     */
    where?: DocumentWhereInput
    /**
     * Limit how many Documents to update.
     */
    limit?: number
  }

  /**
   * Document updateManyAndReturn
   */
  export type DocumentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * The data used to update Documents.
     */
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyInput>
    /**
     * Filter which Documents to update
     */
    where?: DocumentWhereInput
    /**
     * Limit how many Documents to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Document upsert
   */
  export type DocumentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The filter to search for the Document to update in case it exists.
     */
    where: DocumentWhereUniqueInput
    /**
     * In case the Document found by the `where` argument doesn't exist, create a new Document with this data.
     */
    create: XOR<DocumentCreateInput, DocumentUncheckedCreateInput>
    /**
     * In case the Document was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DocumentUpdateInput, DocumentUncheckedUpdateInput>
  }

  /**
   * Document delete
   */
  export type DocumentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter which Document to delete.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document deleteMany
   */
  export type DocumentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Documents to delete
     */
    where?: DocumentWhereInput
    /**
     * Limit how many Documents to delete.
     */
    limit?: number
  }

  /**
   * Document.lastUpdatedBy
   */
  export type Document$lastUpdatedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analyst
     */
    select?: AnalystSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analyst
     */
    omit?: AnalystOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalystInclude<ExtArgs> | null
    where?: AnalystWhereInput
  }

  /**
   * Document.rule
   */
  export type Document$ruleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BusinessRule
     */
    select?: BusinessRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BusinessRule
     */
    omit?: BusinessRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BusinessRuleInclude<ExtArgs> | null
    where?: BusinessRuleWhereInput
  }

  /**
   * Document.customization
   */
  export type Document$customizationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    where?: CustomizationWhereInput
  }

  /**
   * Document.integration
   */
  export type Document$integrationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    where?: IntegrationWhereInput
  }

  /**
   * Document without action
   */
  export type DocumentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
  }


  /**
   * Model Customization
   */

  export type AggregateCustomization = {
    _count: CustomizationCountAggregateOutputType | null
    _min: CustomizationMinAggregateOutputType | null
    _max: CustomizationMaxAggregateOutputType | null
  }

  export type CustomizationMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    active: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    authorId: string | null
  }

  export type CustomizationMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    active: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    authorId: string | null
  }

  export type CustomizationCountAggregateOutputType = {
    id: number
    name: number
    description: number
    active: number
    createdAt: number
    updatedAt: number
    authorId: number
    _all: number
  }


  export type CustomizationMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    authorId?: true
  }

  export type CustomizationMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    authorId?: true
  }

  export type CustomizationCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    active?: true
    createdAt?: true
    updatedAt?: true
    authorId?: true
    _all?: true
  }

  export type CustomizationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Customization to aggregate.
     */
    where?: CustomizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customizations to fetch.
     */
    orderBy?: CustomizationOrderByWithRelationInput | CustomizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CustomizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Customizations
    **/
    _count?: true | CustomizationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CustomizationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CustomizationMaxAggregateInputType
  }

  export type GetCustomizationAggregateType<T extends CustomizationAggregateArgs> = {
        [P in keyof T & keyof AggregateCustomization]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCustomization[P]>
      : GetScalarType<T[P], AggregateCustomization[P]>
  }




  export type CustomizationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CustomizationWhereInput
    orderBy?: CustomizationOrderByWithAggregationInput | CustomizationOrderByWithAggregationInput[]
    by: CustomizationScalarFieldEnum[] | CustomizationScalarFieldEnum
    having?: CustomizationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CustomizationCountAggregateInputType | true
    _min?: CustomizationMinAggregateInputType
    _max?: CustomizationMaxAggregateInputType
  }

  export type CustomizationGroupByOutputType = {
    id: string
    name: string
    description: string | null
    active: boolean
    createdAt: Date
    updatedAt: Date
    authorId: string
    _count: CustomizationCountAggregateOutputType | null
    _min: CustomizationMinAggregateOutputType | null
    _max: CustomizationMaxAggregateOutputType | null
  }

  type GetCustomizationGroupByPayload<T extends CustomizationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CustomizationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CustomizationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CustomizationGroupByOutputType[P]>
            : GetScalarType<T[P], CustomizationGroupByOutputType[P]>
        }
      >
    >


  export type CustomizationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    author?: boolean | AnalystDefaultArgs<ExtArgs>
    franchises?: boolean | Customization$franchisesArgs<ExtArgs>
    documents?: boolean | Customization$documentsArgs<ExtArgs>
    _count?: boolean | CustomizationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customization"]>

  export type CustomizationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customization"]>

  export type CustomizationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customization"]>

  export type CustomizationSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    active?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
  }

  export type CustomizationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "active" | "createdAt" | "updatedAt" | "authorId", ExtArgs["result"]["customization"]>
  export type CustomizationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | AnalystDefaultArgs<ExtArgs>
    franchises?: boolean | Customization$franchisesArgs<ExtArgs>
    documents?: boolean | Customization$documentsArgs<ExtArgs>
    _count?: boolean | CustomizationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CustomizationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }
  export type CustomizationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }

  export type $CustomizationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Customization"
    objects: {
      author: Prisma.$AnalystPayload<ExtArgs>
      franchises: Prisma.$FranchiseCustomizationPayload<ExtArgs>[]
      documents: Prisma.$DocumentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      active: boolean
      createdAt: Date
      updatedAt: Date
      authorId: string
    }, ExtArgs["result"]["customization"]>
    composites: {}
  }

  type CustomizationGetPayload<S extends boolean | null | undefined | CustomizationDefaultArgs> = $Result.GetResult<Prisma.$CustomizationPayload, S>

  type CustomizationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CustomizationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CustomizationCountAggregateInputType | true
    }

  export interface CustomizationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Customization'], meta: { name: 'Customization' } }
    /**
     * Find zero or one Customization that matches the filter.
     * @param {CustomizationFindUniqueArgs} args - Arguments to find a Customization
     * @example
     * // Get one Customization
     * const customization = await prisma.customization.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CustomizationFindUniqueArgs>(args: SelectSubset<T, CustomizationFindUniqueArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Customization that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CustomizationFindUniqueOrThrowArgs} args - Arguments to find a Customization
     * @example
     * // Get one Customization
     * const customization = await prisma.customization.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CustomizationFindUniqueOrThrowArgs>(args: SelectSubset<T, CustomizationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customization that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomizationFindFirstArgs} args - Arguments to find a Customization
     * @example
     * // Get one Customization
     * const customization = await prisma.customization.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CustomizationFindFirstArgs>(args?: SelectSubset<T, CustomizationFindFirstArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customization that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomizationFindFirstOrThrowArgs} args - Arguments to find a Customization
     * @example
     * // Get one Customization
     * const customization = await prisma.customization.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CustomizationFindFirstOrThrowArgs>(args?: SelectSubset<T, CustomizationFindFirstOrThrowArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Customizations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomizationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Customizations
     * const customizations = await prisma.customization.findMany()
     * 
     * // Get first 10 Customizations
     * const customizations = await prisma.customization.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const customizationWithIdOnly = await prisma.customization.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CustomizationFindManyArgs>(args?: SelectSubset<T, CustomizationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Customization.
     * @param {CustomizationCreateArgs} args - Arguments to create a Customization.
     * @example
     * // Create one Customization
     * const Customization = await prisma.customization.create({
     *   data: {
     *     // ... data to create a Customization
     *   }
     * })
     * 
     */
    create<T extends CustomizationCreateArgs>(args: SelectSubset<T, CustomizationCreateArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Customizations.
     * @param {CustomizationCreateManyArgs} args - Arguments to create many Customizations.
     * @example
     * // Create many Customizations
     * const customization = await prisma.customization.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CustomizationCreateManyArgs>(args?: SelectSubset<T, CustomizationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Customizations and returns the data saved in the database.
     * @param {CustomizationCreateManyAndReturnArgs} args - Arguments to create many Customizations.
     * @example
     * // Create many Customizations
     * const customization = await prisma.customization.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Customizations and only return the `id`
     * const customizationWithIdOnly = await prisma.customization.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CustomizationCreateManyAndReturnArgs>(args?: SelectSubset<T, CustomizationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Customization.
     * @param {CustomizationDeleteArgs} args - Arguments to delete one Customization.
     * @example
     * // Delete one Customization
     * const Customization = await prisma.customization.delete({
     *   where: {
     *     // ... filter to delete one Customization
     *   }
     * })
     * 
     */
    delete<T extends CustomizationDeleteArgs>(args: SelectSubset<T, CustomizationDeleteArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Customization.
     * @param {CustomizationUpdateArgs} args - Arguments to update one Customization.
     * @example
     * // Update one Customization
     * const customization = await prisma.customization.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CustomizationUpdateArgs>(args: SelectSubset<T, CustomizationUpdateArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Customizations.
     * @param {CustomizationDeleteManyArgs} args - Arguments to filter Customizations to delete.
     * @example
     * // Delete a few Customizations
     * const { count } = await prisma.customization.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CustomizationDeleteManyArgs>(args?: SelectSubset<T, CustomizationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Customizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomizationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Customizations
     * const customization = await prisma.customization.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CustomizationUpdateManyArgs>(args: SelectSubset<T, CustomizationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Customizations and returns the data updated in the database.
     * @param {CustomizationUpdateManyAndReturnArgs} args - Arguments to update many Customizations.
     * @example
     * // Update many Customizations
     * const customization = await prisma.customization.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Customizations and only return the `id`
     * const customizationWithIdOnly = await prisma.customization.updateManyAndReturn({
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
    updateManyAndReturn<T extends CustomizationUpdateManyAndReturnArgs>(args: SelectSubset<T, CustomizationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Customization.
     * @param {CustomizationUpsertArgs} args - Arguments to update or create a Customization.
     * @example
     * // Update or create a Customization
     * const customization = await prisma.customization.upsert({
     *   create: {
     *     // ... data to create a Customization
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Customization we want to update
     *   }
     * })
     */
    upsert<T extends CustomizationUpsertArgs>(args: SelectSubset<T, CustomizationUpsertArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Customizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomizationCountArgs} args - Arguments to filter Customizations to count.
     * @example
     * // Count the number of Customizations
     * const count = await prisma.customization.count({
     *   where: {
     *     // ... the filter for the Customizations we want to count
     *   }
     * })
    **/
    count<T extends CustomizationCountArgs>(
      args?: Subset<T, CustomizationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CustomizationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Customization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomizationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CustomizationAggregateArgs>(args: Subset<T, CustomizationAggregateArgs>): Prisma.PrismaPromise<GetCustomizationAggregateType<T>>

    /**
     * Group by Customization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomizationGroupByArgs} args - Group by arguments.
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
      T extends CustomizationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CustomizationGroupByArgs['orderBy'] }
        : { orderBy?: CustomizationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CustomizationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCustomizationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Customization model
   */
  readonly fields: CustomizationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Customization.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CustomizationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    author<T extends AnalystDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnalystDefaultArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    franchises<T extends Customization$franchisesArgs<ExtArgs> = {}>(args?: Subset<T, Customization$franchisesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    documents<T extends Customization$documentsArgs<ExtArgs> = {}>(args?: Subset<T, Customization$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Customization model
   */
  interface CustomizationFieldRefs {
    readonly id: FieldRef<"Customization", 'String'>
    readonly name: FieldRef<"Customization", 'String'>
    readonly description: FieldRef<"Customization", 'String'>
    readonly active: FieldRef<"Customization", 'Boolean'>
    readonly createdAt: FieldRef<"Customization", 'DateTime'>
    readonly updatedAt: FieldRef<"Customization", 'DateTime'>
    readonly authorId: FieldRef<"Customization", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Customization findUnique
   */
  export type CustomizationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    /**
     * Filter, which Customization to fetch.
     */
    where: CustomizationWhereUniqueInput
  }

  /**
   * Customization findUniqueOrThrow
   */
  export type CustomizationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    /**
     * Filter, which Customization to fetch.
     */
    where: CustomizationWhereUniqueInput
  }

  /**
   * Customization findFirst
   */
  export type CustomizationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    /**
     * Filter, which Customization to fetch.
     */
    where?: CustomizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customizations to fetch.
     */
    orderBy?: CustomizationOrderByWithRelationInput | CustomizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Customizations.
     */
    cursor?: CustomizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Customizations.
     */
    distinct?: CustomizationScalarFieldEnum | CustomizationScalarFieldEnum[]
  }

  /**
   * Customization findFirstOrThrow
   */
  export type CustomizationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    /**
     * Filter, which Customization to fetch.
     */
    where?: CustomizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customizations to fetch.
     */
    orderBy?: CustomizationOrderByWithRelationInput | CustomizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Customizations.
     */
    cursor?: CustomizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Customizations.
     */
    distinct?: CustomizationScalarFieldEnum | CustomizationScalarFieldEnum[]
  }

  /**
   * Customization findMany
   */
  export type CustomizationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    /**
     * Filter, which Customizations to fetch.
     */
    where?: CustomizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customizations to fetch.
     */
    orderBy?: CustomizationOrderByWithRelationInput | CustomizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Customizations.
     */
    cursor?: CustomizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Customizations.
     */
    distinct?: CustomizationScalarFieldEnum | CustomizationScalarFieldEnum[]
  }

  /**
   * Customization create
   */
  export type CustomizationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    /**
     * The data needed to create a Customization.
     */
    data: XOR<CustomizationCreateInput, CustomizationUncheckedCreateInput>
  }

  /**
   * Customization createMany
   */
  export type CustomizationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Customizations.
     */
    data: CustomizationCreateManyInput | CustomizationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Customization createManyAndReturn
   */
  export type CustomizationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * The data used to create many Customizations.
     */
    data: CustomizationCreateManyInput | CustomizationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Customization update
   */
  export type CustomizationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    /**
     * The data needed to update a Customization.
     */
    data: XOR<CustomizationUpdateInput, CustomizationUncheckedUpdateInput>
    /**
     * Choose, which Customization to update.
     */
    where: CustomizationWhereUniqueInput
  }

  /**
   * Customization updateMany
   */
  export type CustomizationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Customizations.
     */
    data: XOR<CustomizationUpdateManyMutationInput, CustomizationUncheckedUpdateManyInput>
    /**
     * Filter which Customizations to update
     */
    where?: CustomizationWhereInput
    /**
     * Limit how many Customizations to update.
     */
    limit?: number
  }

  /**
   * Customization updateManyAndReturn
   */
  export type CustomizationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * The data used to update Customizations.
     */
    data: XOR<CustomizationUpdateManyMutationInput, CustomizationUncheckedUpdateManyInput>
    /**
     * Filter which Customizations to update
     */
    where?: CustomizationWhereInput
    /**
     * Limit how many Customizations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Customization upsert
   */
  export type CustomizationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    /**
     * The filter to search for the Customization to update in case it exists.
     */
    where: CustomizationWhereUniqueInput
    /**
     * In case the Customization found by the `where` argument doesn't exist, create a new Customization with this data.
     */
    create: XOR<CustomizationCreateInput, CustomizationUncheckedCreateInput>
    /**
     * In case the Customization was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CustomizationUpdateInput, CustomizationUncheckedUpdateInput>
  }

  /**
   * Customization delete
   */
  export type CustomizationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
    /**
     * Filter which Customization to delete.
     */
    where: CustomizationWhereUniqueInput
  }

  /**
   * Customization deleteMany
   */
  export type CustomizationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Customizations to delete
     */
    where?: CustomizationWhereInput
    /**
     * Limit how many Customizations to delete.
     */
    limit?: number
  }

  /**
   * Customization.franchises
   */
  export type Customization$franchisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    where?: FranchiseCustomizationWhereInput
    orderBy?: FranchiseCustomizationOrderByWithRelationInput | FranchiseCustomizationOrderByWithRelationInput[]
    cursor?: FranchiseCustomizationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseCustomizationScalarFieldEnum | FranchiseCustomizationScalarFieldEnum[]
  }

  /**
   * Customization.documents
   */
  export type Customization$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    cursor?: DocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Customization without action
   */
  export type CustomizationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customization
     */
    select?: CustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customization
     */
    omit?: CustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomizationInclude<ExtArgs> | null
  }


  /**
   * Model FranchiseCustomization
   */

  export type AggregateFranchiseCustomization = {
    _count: FranchiseCustomizationCountAggregateOutputType | null
    _min: FranchiseCustomizationMinAggregateOutputType | null
    _max: FranchiseCustomizationMaxAggregateOutputType | null
  }

  export type FranchiseCustomizationMinAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    customizationId: string | null
    active: boolean | null
    activatedAt: Date | null
    deactivatedAt: Date | null
    updatedAt: Date | null
  }

  export type FranchiseCustomizationMaxAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    customizationId: string | null
    active: boolean | null
    activatedAt: Date | null
    deactivatedAt: Date | null
    updatedAt: Date | null
  }

  export type FranchiseCustomizationCountAggregateOutputType = {
    id: number
    franchiseId: number
    customizationId: number
    active: number
    activatedAt: number
    deactivatedAt: number
    updatedAt: number
    _all: number
  }


  export type FranchiseCustomizationMinAggregateInputType = {
    id?: true
    franchiseId?: true
    customizationId?: true
    active?: true
    activatedAt?: true
    deactivatedAt?: true
    updatedAt?: true
  }

  export type FranchiseCustomizationMaxAggregateInputType = {
    id?: true
    franchiseId?: true
    customizationId?: true
    active?: true
    activatedAt?: true
    deactivatedAt?: true
    updatedAt?: true
  }

  export type FranchiseCustomizationCountAggregateInputType = {
    id?: true
    franchiseId?: true
    customizationId?: true
    active?: true
    activatedAt?: true
    deactivatedAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FranchiseCustomizationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseCustomization to aggregate.
     */
    where?: FranchiseCustomizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseCustomizations to fetch.
     */
    orderBy?: FranchiseCustomizationOrderByWithRelationInput | FranchiseCustomizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FranchiseCustomizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseCustomizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseCustomizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FranchiseCustomizations
    **/
    _count?: true | FranchiseCustomizationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FranchiseCustomizationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FranchiseCustomizationMaxAggregateInputType
  }

  export type GetFranchiseCustomizationAggregateType<T extends FranchiseCustomizationAggregateArgs> = {
        [P in keyof T & keyof AggregateFranchiseCustomization]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFranchiseCustomization[P]>
      : GetScalarType<T[P], AggregateFranchiseCustomization[P]>
  }




  export type FranchiseCustomizationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseCustomizationWhereInput
    orderBy?: FranchiseCustomizationOrderByWithAggregationInput | FranchiseCustomizationOrderByWithAggregationInput[]
    by: FranchiseCustomizationScalarFieldEnum[] | FranchiseCustomizationScalarFieldEnum
    having?: FranchiseCustomizationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FranchiseCustomizationCountAggregateInputType | true
    _min?: FranchiseCustomizationMinAggregateInputType
    _max?: FranchiseCustomizationMaxAggregateInputType
  }

  export type FranchiseCustomizationGroupByOutputType = {
    id: string
    franchiseId: string
    customizationId: string
    active: boolean
    activatedAt: Date
    deactivatedAt: Date | null
    updatedAt: Date
    _count: FranchiseCustomizationCountAggregateOutputType | null
    _min: FranchiseCustomizationMinAggregateOutputType | null
    _max: FranchiseCustomizationMaxAggregateOutputType | null
  }

  type GetFranchiseCustomizationGroupByPayload<T extends FranchiseCustomizationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FranchiseCustomizationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FranchiseCustomizationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FranchiseCustomizationGroupByOutputType[P]>
            : GetScalarType<T[P], FranchiseCustomizationGroupByOutputType[P]>
        }
      >
    >


  export type FranchiseCustomizationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    customizationId?: boolean
    active?: boolean
    activatedAt?: boolean
    deactivatedAt?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    customization?: boolean | CustomizationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseCustomization"]>

  export type FranchiseCustomizationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    customizationId?: boolean
    active?: boolean
    activatedAt?: boolean
    deactivatedAt?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    customization?: boolean | CustomizationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseCustomization"]>

  export type FranchiseCustomizationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    customizationId?: boolean
    active?: boolean
    activatedAt?: boolean
    deactivatedAt?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    customization?: boolean | CustomizationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseCustomization"]>

  export type FranchiseCustomizationSelectScalar = {
    id?: boolean
    franchiseId?: boolean
    customizationId?: boolean
    active?: boolean
    activatedAt?: boolean
    deactivatedAt?: boolean
    updatedAt?: boolean
  }

  export type FranchiseCustomizationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "franchiseId" | "customizationId" | "active" | "activatedAt" | "deactivatedAt" | "updatedAt", ExtArgs["result"]["franchiseCustomization"]>
  export type FranchiseCustomizationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    customization?: boolean | CustomizationDefaultArgs<ExtArgs>
  }
  export type FranchiseCustomizationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    customization?: boolean | CustomizationDefaultArgs<ExtArgs>
  }
  export type FranchiseCustomizationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    customization?: boolean | CustomizationDefaultArgs<ExtArgs>
  }

  export type $FranchiseCustomizationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FranchiseCustomization"
    objects: {
      franchise: Prisma.$FranchisePayload<ExtArgs>
      customization: Prisma.$CustomizationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      franchiseId: string
      customizationId: string
      active: boolean
      activatedAt: Date
      deactivatedAt: Date | null
      updatedAt: Date
    }, ExtArgs["result"]["franchiseCustomization"]>
    composites: {}
  }

  type FranchiseCustomizationGetPayload<S extends boolean | null | undefined | FranchiseCustomizationDefaultArgs> = $Result.GetResult<Prisma.$FranchiseCustomizationPayload, S>

  type FranchiseCustomizationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FranchiseCustomizationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FranchiseCustomizationCountAggregateInputType | true
    }

  export interface FranchiseCustomizationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FranchiseCustomization'], meta: { name: 'FranchiseCustomization' } }
    /**
     * Find zero or one FranchiseCustomization that matches the filter.
     * @param {FranchiseCustomizationFindUniqueArgs} args - Arguments to find a FranchiseCustomization
     * @example
     * // Get one FranchiseCustomization
     * const franchiseCustomization = await prisma.franchiseCustomization.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FranchiseCustomizationFindUniqueArgs>(args: SelectSubset<T, FranchiseCustomizationFindUniqueArgs<ExtArgs>>): Prisma__FranchiseCustomizationClient<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FranchiseCustomization that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FranchiseCustomizationFindUniqueOrThrowArgs} args - Arguments to find a FranchiseCustomization
     * @example
     * // Get one FranchiseCustomization
     * const franchiseCustomization = await prisma.franchiseCustomization.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FranchiseCustomizationFindUniqueOrThrowArgs>(args: SelectSubset<T, FranchiseCustomizationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FranchiseCustomizationClient<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseCustomization that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseCustomizationFindFirstArgs} args - Arguments to find a FranchiseCustomization
     * @example
     * // Get one FranchiseCustomization
     * const franchiseCustomization = await prisma.franchiseCustomization.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FranchiseCustomizationFindFirstArgs>(args?: SelectSubset<T, FranchiseCustomizationFindFirstArgs<ExtArgs>>): Prisma__FranchiseCustomizationClient<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseCustomization that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseCustomizationFindFirstOrThrowArgs} args - Arguments to find a FranchiseCustomization
     * @example
     * // Get one FranchiseCustomization
     * const franchiseCustomization = await prisma.franchiseCustomization.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FranchiseCustomizationFindFirstOrThrowArgs>(args?: SelectSubset<T, FranchiseCustomizationFindFirstOrThrowArgs<ExtArgs>>): Prisma__FranchiseCustomizationClient<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FranchiseCustomizations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseCustomizationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FranchiseCustomizations
     * const franchiseCustomizations = await prisma.franchiseCustomization.findMany()
     * 
     * // Get first 10 FranchiseCustomizations
     * const franchiseCustomizations = await prisma.franchiseCustomization.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const franchiseCustomizationWithIdOnly = await prisma.franchiseCustomization.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FranchiseCustomizationFindManyArgs>(args?: SelectSubset<T, FranchiseCustomizationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FranchiseCustomization.
     * @param {FranchiseCustomizationCreateArgs} args - Arguments to create a FranchiseCustomization.
     * @example
     * // Create one FranchiseCustomization
     * const FranchiseCustomization = await prisma.franchiseCustomization.create({
     *   data: {
     *     // ... data to create a FranchiseCustomization
     *   }
     * })
     * 
     */
    create<T extends FranchiseCustomizationCreateArgs>(args: SelectSubset<T, FranchiseCustomizationCreateArgs<ExtArgs>>): Prisma__FranchiseCustomizationClient<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FranchiseCustomizations.
     * @param {FranchiseCustomizationCreateManyArgs} args - Arguments to create many FranchiseCustomizations.
     * @example
     * // Create many FranchiseCustomizations
     * const franchiseCustomization = await prisma.franchiseCustomization.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FranchiseCustomizationCreateManyArgs>(args?: SelectSubset<T, FranchiseCustomizationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FranchiseCustomizations and returns the data saved in the database.
     * @param {FranchiseCustomizationCreateManyAndReturnArgs} args - Arguments to create many FranchiseCustomizations.
     * @example
     * // Create many FranchiseCustomizations
     * const franchiseCustomization = await prisma.franchiseCustomization.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FranchiseCustomizations and only return the `id`
     * const franchiseCustomizationWithIdOnly = await prisma.franchiseCustomization.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FranchiseCustomizationCreateManyAndReturnArgs>(args?: SelectSubset<T, FranchiseCustomizationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FranchiseCustomization.
     * @param {FranchiseCustomizationDeleteArgs} args - Arguments to delete one FranchiseCustomization.
     * @example
     * // Delete one FranchiseCustomization
     * const FranchiseCustomization = await prisma.franchiseCustomization.delete({
     *   where: {
     *     // ... filter to delete one FranchiseCustomization
     *   }
     * })
     * 
     */
    delete<T extends FranchiseCustomizationDeleteArgs>(args: SelectSubset<T, FranchiseCustomizationDeleteArgs<ExtArgs>>): Prisma__FranchiseCustomizationClient<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FranchiseCustomization.
     * @param {FranchiseCustomizationUpdateArgs} args - Arguments to update one FranchiseCustomization.
     * @example
     * // Update one FranchiseCustomization
     * const franchiseCustomization = await prisma.franchiseCustomization.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FranchiseCustomizationUpdateArgs>(args: SelectSubset<T, FranchiseCustomizationUpdateArgs<ExtArgs>>): Prisma__FranchiseCustomizationClient<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FranchiseCustomizations.
     * @param {FranchiseCustomizationDeleteManyArgs} args - Arguments to filter FranchiseCustomizations to delete.
     * @example
     * // Delete a few FranchiseCustomizations
     * const { count } = await prisma.franchiseCustomization.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FranchiseCustomizationDeleteManyArgs>(args?: SelectSubset<T, FranchiseCustomizationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseCustomizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseCustomizationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FranchiseCustomizations
     * const franchiseCustomization = await prisma.franchiseCustomization.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FranchiseCustomizationUpdateManyArgs>(args: SelectSubset<T, FranchiseCustomizationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseCustomizations and returns the data updated in the database.
     * @param {FranchiseCustomizationUpdateManyAndReturnArgs} args - Arguments to update many FranchiseCustomizations.
     * @example
     * // Update many FranchiseCustomizations
     * const franchiseCustomization = await prisma.franchiseCustomization.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FranchiseCustomizations and only return the `id`
     * const franchiseCustomizationWithIdOnly = await prisma.franchiseCustomization.updateManyAndReturn({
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
    updateManyAndReturn<T extends FranchiseCustomizationUpdateManyAndReturnArgs>(args: SelectSubset<T, FranchiseCustomizationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FranchiseCustomization.
     * @param {FranchiseCustomizationUpsertArgs} args - Arguments to update or create a FranchiseCustomization.
     * @example
     * // Update or create a FranchiseCustomization
     * const franchiseCustomization = await prisma.franchiseCustomization.upsert({
     *   create: {
     *     // ... data to create a FranchiseCustomization
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FranchiseCustomization we want to update
     *   }
     * })
     */
    upsert<T extends FranchiseCustomizationUpsertArgs>(args: SelectSubset<T, FranchiseCustomizationUpsertArgs<ExtArgs>>): Prisma__FranchiseCustomizationClient<$Result.GetResult<Prisma.$FranchiseCustomizationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FranchiseCustomizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseCustomizationCountArgs} args - Arguments to filter FranchiseCustomizations to count.
     * @example
     * // Count the number of FranchiseCustomizations
     * const count = await prisma.franchiseCustomization.count({
     *   where: {
     *     // ... the filter for the FranchiseCustomizations we want to count
     *   }
     * })
    **/
    count<T extends FranchiseCustomizationCountArgs>(
      args?: Subset<T, FranchiseCustomizationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FranchiseCustomizationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FranchiseCustomization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseCustomizationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FranchiseCustomizationAggregateArgs>(args: Subset<T, FranchiseCustomizationAggregateArgs>): Prisma.PrismaPromise<GetFranchiseCustomizationAggregateType<T>>

    /**
     * Group by FranchiseCustomization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseCustomizationGroupByArgs} args - Group by arguments.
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
      T extends FranchiseCustomizationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FranchiseCustomizationGroupByArgs['orderBy'] }
        : { orderBy?: FranchiseCustomizationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FranchiseCustomizationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFranchiseCustomizationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FranchiseCustomization model
   */
  readonly fields: FranchiseCustomizationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FranchiseCustomization.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FranchiseCustomizationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends FranchiseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FranchiseDefaultArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    customization<T extends CustomizationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CustomizationDefaultArgs<ExtArgs>>): Prisma__CustomizationClient<$Result.GetResult<Prisma.$CustomizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the FranchiseCustomization model
   */
  interface FranchiseCustomizationFieldRefs {
    readonly id: FieldRef<"FranchiseCustomization", 'String'>
    readonly franchiseId: FieldRef<"FranchiseCustomization", 'String'>
    readonly customizationId: FieldRef<"FranchiseCustomization", 'String'>
    readonly active: FieldRef<"FranchiseCustomization", 'Boolean'>
    readonly activatedAt: FieldRef<"FranchiseCustomization", 'DateTime'>
    readonly deactivatedAt: FieldRef<"FranchiseCustomization", 'DateTime'>
    readonly updatedAt: FieldRef<"FranchiseCustomization", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FranchiseCustomization findUnique
   */
  export type FranchiseCustomizationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseCustomization to fetch.
     */
    where: FranchiseCustomizationWhereUniqueInput
  }

  /**
   * FranchiseCustomization findUniqueOrThrow
   */
  export type FranchiseCustomizationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseCustomization to fetch.
     */
    where: FranchiseCustomizationWhereUniqueInput
  }

  /**
   * FranchiseCustomization findFirst
   */
  export type FranchiseCustomizationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseCustomization to fetch.
     */
    where?: FranchiseCustomizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseCustomizations to fetch.
     */
    orderBy?: FranchiseCustomizationOrderByWithRelationInput | FranchiseCustomizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseCustomizations.
     */
    cursor?: FranchiseCustomizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseCustomizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseCustomizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseCustomizations.
     */
    distinct?: FranchiseCustomizationScalarFieldEnum | FranchiseCustomizationScalarFieldEnum[]
  }

  /**
   * FranchiseCustomization findFirstOrThrow
   */
  export type FranchiseCustomizationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseCustomization to fetch.
     */
    where?: FranchiseCustomizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseCustomizations to fetch.
     */
    orderBy?: FranchiseCustomizationOrderByWithRelationInput | FranchiseCustomizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseCustomizations.
     */
    cursor?: FranchiseCustomizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseCustomizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseCustomizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseCustomizations.
     */
    distinct?: FranchiseCustomizationScalarFieldEnum | FranchiseCustomizationScalarFieldEnum[]
  }

  /**
   * FranchiseCustomization findMany
   */
  export type FranchiseCustomizationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseCustomizations to fetch.
     */
    where?: FranchiseCustomizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseCustomizations to fetch.
     */
    orderBy?: FranchiseCustomizationOrderByWithRelationInput | FranchiseCustomizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FranchiseCustomizations.
     */
    cursor?: FranchiseCustomizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseCustomizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseCustomizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseCustomizations.
     */
    distinct?: FranchiseCustomizationScalarFieldEnum | FranchiseCustomizationScalarFieldEnum[]
  }

  /**
   * FranchiseCustomization create
   */
  export type FranchiseCustomizationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    /**
     * The data needed to create a FranchiseCustomization.
     */
    data: XOR<FranchiseCustomizationCreateInput, FranchiseCustomizationUncheckedCreateInput>
  }

  /**
   * FranchiseCustomization createMany
   */
  export type FranchiseCustomizationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FranchiseCustomizations.
     */
    data: FranchiseCustomizationCreateManyInput | FranchiseCustomizationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FranchiseCustomization createManyAndReturn
   */
  export type FranchiseCustomizationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * The data used to create many FranchiseCustomizations.
     */
    data: FranchiseCustomizationCreateManyInput | FranchiseCustomizationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseCustomization update
   */
  export type FranchiseCustomizationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    /**
     * The data needed to update a FranchiseCustomization.
     */
    data: XOR<FranchiseCustomizationUpdateInput, FranchiseCustomizationUncheckedUpdateInput>
    /**
     * Choose, which FranchiseCustomization to update.
     */
    where: FranchiseCustomizationWhereUniqueInput
  }

  /**
   * FranchiseCustomization updateMany
   */
  export type FranchiseCustomizationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FranchiseCustomizations.
     */
    data: XOR<FranchiseCustomizationUpdateManyMutationInput, FranchiseCustomizationUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseCustomizations to update
     */
    where?: FranchiseCustomizationWhereInput
    /**
     * Limit how many FranchiseCustomizations to update.
     */
    limit?: number
  }

  /**
   * FranchiseCustomization updateManyAndReturn
   */
  export type FranchiseCustomizationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * The data used to update FranchiseCustomizations.
     */
    data: XOR<FranchiseCustomizationUpdateManyMutationInput, FranchiseCustomizationUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseCustomizations to update
     */
    where?: FranchiseCustomizationWhereInput
    /**
     * Limit how many FranchiseCustomizations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseCustomization upsert
   */
  export type FranchiseCustomizationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    /**
     * The filter to search for the FranchiseCustomization to update in case it exists.
     */
    where: FranchiseCustomizationWhereUniqueInput
    /**
     * In case the FranchiseCustomization found by the `where` argument doesn't exist, create a new FranchiseCustomization with this data.
     */
    create: XOR<FranchiseCustomizationCreateInput, FranchiseCustomizationUncheckedCreateInput>
    /**
     * In case the FranchiseCustomization was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FranchiseCustomizationUpdateInput, FranchiseCustomizationUncheckedUpdateInput>
  }

  /**
   * FranchiseCustomization delete
   */
  export type FranchiseCustomizationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
    /**
     * Filter which FranchiseCustomization to delete.
     */
    where: FranchiseCustomizationWhereUniqueInput
  }

  /**
   * FranchiseCustomization deleteMany
   */
  export type FranchiseCustomizationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseCustomizations to delete
     */
    where?: FranchiseCustomizationWhereInput
    /**
     * Limit how many FranchiseCustomizations to delete.
     */
    limit?: number
  }

  /**
   * FranchiseCustomization without action
   */
  export type FranchiseCustomizationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseCustomization
     */
    select?: FranchiseCustomizationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseCustomization
     */
    omit?: FranchiseCustomizationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseCustomizationInclude<ExtArgs> | null
  }


  /**
   * Model Integration
   */

  export type AggregateIntegration = {
    _count: IntegrationCountAggregateOutputType | null
    _min: IntegrationMinAggregateOutputType | null
    _max: IntegrationMaxAggregateOutputType | null
  }

  export type IntegrationMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
    authorId: string | null
  }

  export type IntegrationMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
    authorId: string | null
  }

  export type IntegrationCountAggregateOutputType = {
    id: number
    name: number
    description: number
    createdAt: number
    updatedAt: number
    authorId: number
    _all: number
  }


  export type IntegrationMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    authorId?: true
  }

  export type IntegrationMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    authorId?: true
  }

  export type IntegrationCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    authorId?: true
    _all?: true
  }

  export type IntegrationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Integration to aggregate.
     */
    where?: IntegrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Integrations to fetch.
     */
    orderBy?: IntegrationOrderByWithRelationInput | IntegrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IntegrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Integrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Integrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Integrations
    **/
    _count?: true | IntegrationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IntegrationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IntegrationMaxAggregateInputType
  }

  export type GetIntegrationAggregateType<T extends IntegrationAggregateArgs> = {
        [P in keyof T & keyof AggregateIntegration]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIntegration[P]>
      : GetScalarType<T[P], AggregateIntegration[P]>
  }




  export type IntegrationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntegrationWhereInput
    orderBy?: IntegrationOrderByWithAggregationInput | IntegrationOrderByWithAggregationInput[]
    by: IntegrationScalarFieldEnum[] | IntegrationScalarFieldEnum
    having?: IntegrationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IntegrationCountAggregateInputType | true
    _min?: IntegrationMinAggregateInputType
    _max?: IntegrationMaxAggregateInputType
  }

  export type IntegrationGroupByOutputType = {
    id: string
    name: string
    description: string | null
    createdAt: Date
    updatedAt: Date
    authorId: string
    _count: IntegrationCountAggregateOutputType | null
    _min: IntegrationMinAggregateOutputType | null
    _max: IntegrationMaxAggregateOutputType | null
  }

  type GetIntegrationGroupByPayload<T extends IntegrationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IntegrationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IntegrationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IntegrationGroupByOutputType[P]>
            : GetScalarType<T[P], IntegrationGroupByOutputType[P]>
        }
      >
    >


  export type IntegrationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    author?: boolean | AnalystDefaultArgs<ExtArgs>
    franchises?: boolean | Integration$franchisesArgs<ExtArgs>
    documents?: boolean | Integration$documentsArgs<ExtArgs>
    _count?: boolean | IntegrationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["integration"]>

  export type IntegrationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["integration"]>

  export type IntegrationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["integration"]>

  export type IntegrationSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
  }

  export type IntegrationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "createdAt" | "updatedAt" | "authorId", ExtArgs["result"]["integration"]>
  export type IntegrationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | AnalystDefaultArgs<ExtArgs>
    franchises?: boolean | Integration$franchisesArgs<ExtArgs>
    documents?: boolean | Integration$documentsArgs<ExtArgs>
    _count?: boolean | IntegrationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type IntegrationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }
  export type IntegrationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }

  export type $IntegrationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Integration"
    objects: {
      author: Prisma.$AnalystPayload<ExtArgs>
      franchises: Prisma.$FranchiseIntegrationPayload<ExtArgs>[]
      documents: Prisma.$DocumentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      createdAt: Date
      updatedAt: Date
      authorId: string
    }, ExtArgs["result"]["integration"]>
    composites: {}
  }

  type IntegrationGetPayload<S extends boolean | null | undefined | IntegrationDefaultArgs> = $Result.GetResult<Prisma.$IntegrationPayload, S>

  type IntegrationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IntegrationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IntegrationCountAggregateInputType | true
    }

  export interface IntegrationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Integration'], meta: { name: 'Integration' } }
    /**
     * Find zero or one Integration that matches the filter.
     * @param {IntegrationFindUniqueArgs} args - Arguments to find a Integration
     * @example
     * // Get one Integration
     * const integration = await prisma.integration.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IntegrationFindUniqueArgs>(args: SelectSubset<T, IntegrationFindUniqueArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Integration that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IntegrationFindUniqueOrThrowArgs} args - Arguments to find a Integration
     * @example
     * // Get one Integration
     * const integration = await prisma.integration.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IntegrationFindUniqueOrThrowArgs>(args: SelectSubset<T, IntegrationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Integration that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntegrationFindFirstArgs} args - Arguments to find a Integration
     * @example
     * // Get one Integration
     * const integration = await prisma.integration.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IntegrationFindFirstArgs>(args?: SelectSubset<T, IntegrationFindFirstArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Integration that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntegrationFindFirstOrThrowArgs} args - Arguments to find a Integration
     * @example
     * // Get one Integration
     * const integration = await prisma.integration.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IntegrationFindFirstOrThrowArgs>(args?: SelectSubset<T, IntegrationFindFirstOrThrowArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Integrations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntegrationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Integrations
     * const integrations = await prisma.integration.findMany()
     * 
     * // Get first 10 Integrations
     * const integrations = await prisma.integration.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const integrationWithIdOnly = await prisma.integration.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IntegrationFindManyArgs>(args?: SelectSubset<T, IntegrationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Integration.
     * @param {IntegrationCreateArgs} args - Arguments to create a Integration.
     * @example
     * // Create one Integration
     * const Integration = await prisma.integration.create({
     *   data: {
     *     // ... data to create a Integration
     *   }
     * })
     * 
     */
    create<T extends IntegrationCreateArgs>(args: SelectSubset<T, IntegrationCreateArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Integrations.
     * @param {IntegrationCreateManyArgs} args - Arguments to create many Integrations.
     * @example
     * // Create many Integrations
     * const integration = await prisma.integration.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IntegrationCreateManyArgs>(args?: SelectSubset<T, IntegrationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Integrations and returns the data saved in the database.
     * @param {IntegrationCreateManyAndReturnArgs} args - Arguments to create many Integrations.
     * @example
     * // Create many Integrations
     * const integration = await prisma.integration.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Integrations and only return the `id`
     * const integrationWithIdOnly = await prisma.integration.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IntegrationCreateManyAndReturnArgs>(args?: SelectSubset<T, IntegrationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Integration.
     * @param {IntegrationDeleteArgs} args - Arguments to delete one Integration.
     * @example
     * // Delete one Integration
     * const Integration = await prisma.integration.delete({
     *   where: {
     *     // ... filter to delete one Integration
     *   }
     * })
     * 
     */
    delete<T extends IntegrationDeleteArgs>(args: SelectSubset<T, IntegrationDeleteArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Integration.
     * @param {IntegrationUpdateArgs} args - Arguments to update one Integration.
     * @example
     * // Update one Integration
     * const integration = await prisma.integration.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IntegrationUpdateArgs>(args: SelectSubset<T, IntegrationUpdateArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Integrations.
     * @param {IntegrationDeleteManyArgs} args - Arguments to filter Integrations to delete.
     * @example
     * // Delete a few Integrations
     * const { count } = await prisma.integration.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IntegrationDeleteManyArgs>(args?: SelectSubset<T, IntegrationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Integrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntegrationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Integrations
     * const integration = await prisma.integration.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IntegrationUpdateManyArgs>(args: SelectSubset<T, IntegrationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Integrations and returns the data updated in the database.
     * @param {IntegrationUpdateManyAndReturnArgs} args - Arguments to update many Integrations.
     * @example
     * // Update many Integrations
     * const integration = await prisma.integration.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Integrations and only return the `id`
     * const integrationWithIdOnly = await prisma.integration.updateManyAndReturn({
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
    updateManyAndReturn<T extends IntegrationUpdateManyAndReturnArgs>(args: SelectSubset<T, IntegrationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Integration.
     * @param {IntegrationUpsertArgs} args - Arguments to update or create a Integration.
     * @example
     * // Update or create a Integration
     * const integration = await prisma.integration.upsert({
     *   create: {
     *     // ... data to create a Integration
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Integration we want to update
     *   }
     * })
     */
    upsert<T extends IntegrationUpsertArgs>(args: SelectSubset<T, IntegrationUpsertArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Integrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntegrationCountArgs} args - Arguments to filter Integrations to count.
     * @example
     * // Count the number of Integrations
     * const count = await prisma.integration.count({
     *   where: {
     *     // ... the filter for the Integrations we want to count
     *   }
     * })
    **/
    count<T extends IntegrationCountArgs>(
      args?: Subset<T, IntegrationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IntegrationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Integration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntegrationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends IntegrationAggregateArgs>(args: Subset<T, IntegrationAggregateArgs>): Prisma.PrismaPromise<GetIntegrationAggregateType<T>>

    /**
     * Group by Integration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntegrationGroupByArgs} args - Group by arguments.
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
      T extends IntegrationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IntegrationGroupByArgs['orderBy'] }
        : { orderBy?: IntegrationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, IntegrationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIntegrationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Integration model
   */
  readonly fields: IntegrationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Integration.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IntegrationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    author<T extends AnalystDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnalystDefaultArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    franchises<T extends Integration$franchisesArgs<ExtArgs> = {}>(args?: Subset<T, Integration$franchisesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    documents<T extends Integration$documentsArgs<ExtArgs> = {}>(args?: Subset<T, Integration$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Integration model
   */
  interface IntegrationFieldRefs {
    readonly id: FieldRef<"Integration", 'String'>
    readonly name: FieldRef<"Integration", 'String'>
    readonly description: FieldRef<"Integration", 'String'>
    readonly createdAt: FieldRef<"Integration", 'DateTime'>
    readonly updatedAt: FieldRef<"Integration", 'DateTime'>
    readonly authorId: FieldRef<"Integration", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Integration findUnique
   */
  export type IntegrationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    /**
     * Filter, which Integration to fetch.
     */
    where: IntegrationWhereUniqueInput
  }

  /**
   * Integration findUniqueOrThrow
   */
  export type IntegrationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    /**
     * Filter, which Integration to fetch.
     */
    where: IntegrationWhereUniqueInput
  }

  /**
   * Integration findFirst
   */
  export type IntegrationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    /**
     * Filter, which Integration to fetch.
     */
    where?: IntegrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Integrations to fetch.
     */
    orderBy?: IntegrationOrderByWithRelationInput | IntegrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Integrations.
     */
    cursor?: IntegrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Integrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Integrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Integrations.
     */
    distinct?: IntegrationScalarFieldEnum | IntegrationScalarFieldEnum[]
  }

  /**
   * Integration findFirstOrThrow
   */
  export type IntegrationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    /**
     * Filter, which Integration to fetch.
     */
    where?: IntegrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Integrations to fetch.
     */
    orderBy?: IntegrationOrderByWithRelationInput | IntegrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Integrations.
     */
    cursor?: IntegrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Integrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Integrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Integrations.
     */
    distinct?: IntegrationScalarFieldEnum | IntegrationScalarFieldEnum[]
  }

  /**
   * Integration findMany
   */
  export type IntegrationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    /**
     * Filter, which Integrations to fetch.
     */
    where?: IntegrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Integrations to fetch.
     */
    orderBy?: IntegrationOrderByWithRelationInput | IntegrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Integrations.
     */
    cursor?: IntegrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Integrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Integrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Integrations.
     */
    distinct?: IntegrationScalarFieldEnum | IntegrationScalarFieldEnum[]
  }

  /**
   * Integration create
   */
  export type IntegrationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    /**
     * The data needed to create a Integration.
     */
    data: XOR<IntegrationCreateInput, IntegrationUncheckedCreateInput>
  }

  /**
   * Integration createMany
   */
  export type IntegrationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Integrations.
     */
    data: IntegrationCreateManyInput | IntegrationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Integration createManyAndReturn
   */
  export type IntegrationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * The data used to create many Integrations.
     */
    data: IntegrationCreateManyInput | IntegrationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Integration update
   */
  export type IntegrationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    /**
     * The data needed to update a Integration.
     */
    data: XOR<IntegrationUpdateInput, IntegrationUncheckedUpdateInput>
    /**
     * Choose, which Integration to update.
     */
    where: IntegrationWhereUniqueInput
  }

  /**
   * Integration updateMany
   */
  export type IntegrationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Integrations.
     */
    data: XOR<IntegrationUpdateManyMutationInput, IntegrationUncheckedUpdateManyInput>
    /**
     * Filter which Integrations to update
     */
    where?: IntegrationWhereInput
    /**
     * Limit how many Integrations to update.
     */
    limit?: number
  }

  /**
   * Integration updateManyAndReturn
   */
  export type IntegrationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * The data used to update Integrations.
     */
    data: XOR<IntegrationUpdateManyMutationInput, IntegrationUncheckedUpdateManyInput>
    /**
     * Filter which Integrations to update
     */
    where?: IntegrationWhereInput
    /**
     * Limit how many Integrations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Integration upsert
   */
  export type IntegrationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    /**
     * The filter to search for the Integration to update in case it exists.
     */
    where: IntegrationWhereUniqueInput
    /**
     * In case the Integration found by the `where` argument doesn't exist, create a new Integration with this data.
     */
    create: XOR<IntegrationCreateInput, IntegrationUncheckedCreateInput>
    /**
     * In case the Integration was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IntegrationUpdateInput, IntegrationUncheckedUpdateInput>
  }

  /**
   * Integration delete
   */
  export type IntegrationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
    /**
     * Filter which Integration to delete.
     */
    where: IntegrationWhereUniqueInput
  }

  /**
   * Integration deleteMany
   */
  export type IntegrationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Integrations to delete
     */
    where?: IntegrationWhereInput
    /**
     * Limit how many Integrations to delete.
     */
    limit?: number
  }

  /**
   * Integration.franchises
   */
  export type Integration$franchisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    where?: FranchiseIntegrationWhereInput
    orderBy?: FranchiseIntegrationOrderByWithRelationInput | FranchiseIntegrationOrderByWithRelationInput[]
    cursor?: FranchiseIntegrationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FranchiseIntegrationScalarFieldEnum | FranchiseIntegrationScalarFieldEnum[]
  }

  /**
   * Integration.documents
   */
  export type Integration$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    cursor?: DocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Integration without action
   */
  export type IntegrationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Integration
     */
    select?: IntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Integration
     */
    omit?: IntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntegrationInclude<ExtArgs> | null
  }


  /**
   * Model FranchiseIntegration
   */

  export type AggregateFranchiseIntegration = {
    _count: FranchiseIntegrationCountAggregateOutputType | null
    _min: FranchiseIntegrationMinAggregateOutputType | null
    _max: FranchiseIntegrationMaxAggregateOutputType | null
  }

  export type FranchiseIntegrationMinAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    integrationId: string | null
    active: boolean | null
    activatedAt: Date | null
    deactivatedAt: Date | null
    updatedAt: Date | null
  }

  export type FranchiseIntegrationMaxAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    integrationId: string | null
    active: boolean | null
    activatedAt: Date | null
    deactivatedAt: Date | null
    updatedAt: Date | null
  }

  export type FranchiseIntegrationCountAggregateOutputType = {
    id: number
    franchiseId: number
    integrationId: number
    active: number
    activatedAt: number
    deactivatedAt: number
    updatedAt: number
    _all: number
  }


  export type FranchiseIntegrationMinAggregateInputType = {
    id?: true
    franchiseId?: true
    integrationId?: true
    active?: true
    activatedAt?: true
    deactivatedAt?: true
    updatedAt?: true
  }

  export type FranchiseIntegrationMaxAggregateInputType = {
    id?: true
    franchiseId?: true
    integrationId?: true
    active?: true
    activatedAt?: true
    deactivatedAt?: true
    updatedAt?: true
  }

  export type FranchiseIntegrationCountAggregateInputType = {
    id?: true
    franchiseId?: true
    integrationId?: true
    active?: true
    activatedAt?: true
    deactivatedAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FranchiseIntegrationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseIntegration to aggregate.
     */
    where?: FranchiseIntegrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseIntegrations to fetch.
     */
    orderBy?: FranchiseIntegrationOrderByWithRelationInput | FranchiseIntegrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FranchiseIntegrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseIntegrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseIntegrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FranchiseIntegrations
    **/
    _count?: true | FranchiseIntegrationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FranchiseIntegrationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FranchiseIntegrationMaxAggregateInputType
  }

  export type GetFranchiseIntegrationAggregateType<T extends FranchiseIntegrationAggregateArgs> = {
        [P in keyof T & keyof AggregateFranchiseIntegration]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFranchiseIntegration[P]>
      : GetScalarType<T[P], AggregateFranchiseIntegration[P]>
  }




  export type FranchiseIntegrationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseIntegrationWhereInput
    orderBy?: FranchiseIntegrationOrderByWithAggregationInput | FranchiseIntegrationOrderByWithAggregationInput[]
    by: FranchiseIntegrationScalarFieldEnum[] | FranchiseIntegrationScalarFieldEnum
    having?: FranchiseIntegrationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FranchiseIntegrationCountAggregateInputType | true
    _min?: FranchiseIntegrationMinAggregateInputType
    _max?: FranchiseIntegrationMaxAggregateInputType
  }

  export type FranchiseIntegrationGroupByOutputType = {
    id: string
    franchiseId: string
    integrationId: string
    active: boolean
    activatedAt: Date
    deactivatedAt: Date | null
    updatedAt: Date
    _count: FranchiseIntegrationCountAggregateOutputType | null
    _min: FranchiseIntegrationMinAggregateOutputType | null
    _max: FranchiseIntegrationMaxAggregateOutputType | null
  }

  type GetFranchiseIntegrationGroupByPayload<T extends FranchiseIntegrationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FranchiseIntegrationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FranchiseIntegrationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FranchiseIntegrationGroupByOutputType[P]>
            : GetScalarType<T[P], FranchiseIntegrationGroupByOutputType[P]>
        }
      >
    >


  export type FranchiseIntegrationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    integrationId?: boolean
    active?: boolean
    activatedAt?: boolean
    deactivatedAt?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    integration?: boolean | IntegrationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseIntegration"]>

  export type FranchiseIntegrationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    integrationId?: boolean
    active?: boolean
    activatedAt?: boolean
    deactivatedAt?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    integration?: boolean | IntegrationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseIntegration"]>

  export type FranchiseIntegrationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    integrationId?: boolean
    active?: boolean
    activatedAt?: boolean
    deactivatedAt?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    integration?: boolean | IntegrationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseIntegration"]>

  export type FranchiseIntegrationSelectScalar = {
    id?: boolean
    franchiseId?: boolean
    integrationId?: boolean
    active?: boolean
    activatedAt?: boolean
    deactivatedAt?: boolean
    updatedAt?: boolean
  }

  export type FranchiseIntegrationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "franchiseId" | "integrationId" | "active" | "activatedAt" | "deactivatedAt" | "updatedAt", ExtArgs["result"]["franchiseIntegration"]>
  export type FranchiseIntegrationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    integration?: boolean | IntegrationDefaultArgs<ExtArgs>
  }
  export type FranchiseIntegrationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    integration?: boolean | IntegrationDefaultArgs<ExtArgs>
  }
  export type FranchiseIntegrationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    integration?: boolean | IntegrationDefaultArgs<ExtArgs>
  }

  export type $FranchiseIntegrationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FranchiseIntegration"
    objects: {
      franchise: Prisma.$FranchisePayload<ExtArgs>
      integration: Prisma.$IntegrationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      franchiseId: string
      integrationId: string
      active: boolean
      activatedAt: Date
      deactivatedAt: Date | null
      updatedAt: Date
    }, ExtArgs["result"]["franchiseIntegration"]>
    composites: {}
  }

  type FranchiseIntegrationGetPayload<S extends boolean | null | undefined | FranchiseIntegrationDefaultArgs> = $Result.GetResult<Prisma.$FranchiseIntegrationPayload, S>

  type FranchiseIntegrationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FranchiseIntegrationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FranchiseIntegrationCountAggregateInputType | true
    }

  export interface FranchiseIntegrationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FranchiseIntegration'], meta: { name: 'FranchiseIntegration' } }
    /**
     * Find zero or one FranchiseIntegration that matches the filter.
     * @param {FranchiseIntegrationFindUniqueArgs} args - Arguments to find a FranchiseIntegration
     * @example
     * // Get one FranchiseIntegration
     * const franchiseIntegration = await prisma.franchiseIntegration.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FranchiseIntegrationFindUniqueArgs>(args: SelectSubset<T, FranchiseIntegrationFindUniqueArgs<ExtArgs>>): Prisma__FranchiseIntegrationClient<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FranchiseIntegration that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FranchiseIntegrationFindUniqueOrThrowArgs} args - Arguments to find a FranchiseIntegration
     * @example
     * // Get one FranchiseIntegration
     * const franchiseIntegration = await prisma.franchiseIntegration.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FranchiseIntegrationFindUniqueOrThrowArgs>(args: SelectSubset<T, FranchiseIntegrationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FranchiseIntegrationClient<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseIntegration that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseIntegrationFindFirstArgs} args - Arguments to find a FranchiseIntegration
     * @example
     * // Get one FranchiseIntegration
     * const franchiseIntegration = await prisma.franchiseIntegration.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FranchiseIntegrationFindFirstArgs>(args?: SelectSubset<T, FranchiseIntegrationFindFirstArgs<ExtArgs>>): Prisma__FranchiseIntegrationClient<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseIntegration that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseIntegrationFindFirstOrThrowArgs} args - Arguments to find a FranchiseIntegration
     * @example
     * // Get one FranchiseIntegration
     * const franchiseIntegration = await prisma.franchiseIntegration.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FranchiseIntegrationFindFirstOrThrowArgs>(args?: SelectSubset<T, FranchiseIntegrationFindFirstOrThrowArgs<ExtArgs>>): Prisma__FranchiseIntegrationClient<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FranchiseIntegrations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseIntegrationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FranchiseIntegrations
     * const franchiseIntegrations = await prisma.franchiseIntegration.findMany()
     * 
     * // Get first 10 FranchiseIntegrations
     * const franchiseIntegrations = await prisma.franchiseIntegration.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const franchiseIntegrationWithIdOnly = await prisma.franchiseIntegration.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FranchiseIntegrationFindManyArgs>(args?: SelectSubset<T, FranchiseIntegrationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FranchiseIntegration.
     * @param {FranchiseIntegrationCreateArgs} args - Arguments to create a FranchiseIntegration.
     * @example
     * // Create one FranchiseIntegration
     * const FranchiseIntegration = await prisma.franchiseIntegration.create({
     *   data: {
     *     // ... data to create a FranchiseIntegration
     *   }
     * })
     * 
     */
    create<T extends FranchiseIntegrationCreateArgs>(args: SelectSubset<T, FranchiseIntegrationCreateArgs<ExtArgs>>): Prisma__FranchiseIntegrationClient<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FranchiseIntegrations.
     * @param {FranchiseIntegrationCreateManyArgs} args - Arguments to create many FranchiseIntegrations.
     * @example
     * // Create many FranchiseIntegrations
     * const franchiseIntegration = await prisma.franchiseIntegration.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FranchiseIntegrationCreateManyArgs>(args?: SelectSubset<T, FranchiseIntegrationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FranchiseIntegrations and returns the data saved in the database.
     * @param {FranchiseIntegrationCreateManyAndReturnArgs} args - Arguments to create many FranchiseIntegrations.
     * @example
     * // Create many FranchiseIntegrations
     * const franchiseIntegration = await prisma.franchiseIntegration.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FranchiseIntegrations and only return the `id`
     * const franchiseIntegrationWithIdOnly = await prisma.franchiseIntegration.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FranchiseIntegrationCreateManyAndReturnArgs>(args?: SelectSubset<T, FranchiseIntegrationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FranchiseIntegration.
     * @param {FranchiseIntegrationDeleteArgs} args - Arguments to delete one FranchiseIntegration.
     * @example
     * // Delete one FranchiseIntegration
     * const FranchiseIntegration = await prisma.franchiseIntegration.delete({
     *   where: {
     *     // ... filter to delete one FranchiseIntegration
     *   }
     * })
     * 
     */
    delete<T extends FranchiseIntegrationDeleteArgs>(args: SelectSubset<T, FranchiseIntegrationDeleteArgs<ExtArgs>>): Prisma__FranchiseIntegrationClient<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FranchiseIntegration.
     * @param {FranchiseIntegrationUpdateArgs} args - Arguments to update one FranchiseIntegration.
     * @example
     * // Update one FranchiseIntegration
     * const franchiseIntegration = await prisma.franchiseIntegration.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FranchiseIntegrationUpdateArgs>(args: SelectSubset<T, FranchiseIntegrationUpdateArgs<ExtArgs>>): Prisma__FranchiseIntegrationClient<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FranchiseIntegrations.
     * @param {FranchiseIntegrationDeleteManyArgs} args - Arguments to filter FranchiseIntegrations to delete.
     * @example
     * // Delete a few FranchiseIntegrations
     * const { count } = await prisma.franchiseIntegration.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FranchiseIntegrationDeleteManyArgs>(args?: SelectSubset<T, FranchiseIntegrationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseIntegrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseIntegrationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FranchiseIntegrations
     * const franchiseIntegration = await prisma.franchiseIntegration.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FranchiseIntegrationUpdateManyArgs>(args: SelectSubset<T, FranchiseIntegrationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseIntegrations and returns the data updated in the database.
     * @param {FranchiseIntegrationUpdateManyAndReturnArgs} args - Arguments to update many FranchiseIntegrations.
     * @example
     * // Update many FranchiseIntegrations
     * const franchiseIntegration = await prisma.franchiseIntegration.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FranchiseIntegrations and only return the `id`
     * const franchiseIntegrationWithIdOnly = await prisma.franchiseIntegration.updateManyAndReturn({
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
    updateManyAndReturn<T extends FranchiseIntegrationUpdateManyAndReturnArgs>(args: SelectSubset<T, FranchiseIntegrationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FranchiseIntegration.
     * @param {FranchiseIntegrationUpsertArgs} args - Arguments to update or create a FranchiseIntegration.
     * @example
     * // Update or create a FranchiseIntegration
     * const franchiseIntegration = await prisma.franchiseIntegration.upsert({
     *   create: {
     *     // ... data to create a FranchiseIntegration
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FranchiseIntegration we want to update
     *   }
     * })
     */
    upsert<T extends FranchiseIntegrationUpsertArgs>(args: SelectSubset<T, FranchiseIntegrationUpsertArgs<ExtArgs>>): Prisma__FranchiseIntegrationClient<$Result.GetResult<Prisma.$FranchiseIntegrationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FranchiseIntegrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseIntegrationCountArgs} args - Arguments to filter FranchiseIntegrations to count.
     * @example
     * // Count the number of FranchiseIntegrations
     * const count = await prisma.franchiseIntegration.count({
     *   where: {
     *     // ... the filter for the FranchiseIntegrations we want to count
     *   }
     * })
    **/
    count<T extends FranchiseIntegrationCountArgs>(
      args?: Subset<T, FranchiseIntegrationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FranchiseIntegrationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FranchiseIntegration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseIntegrationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FranchiseIntegrationAggregateArgs>(args: Subset<T, FranchiseIntegrationAggregateArgs>): Prisma.PrismaPromise<GetFranchiseIntegrationAggregateType<T>>

    /**
     * Group by FranchiseIntegration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseIntegrationGroupByArgs} args - Group by arguments.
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
      T extends FranchiseIntegrationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FranchiseIntegrationGroupByArgs['orderBy'] }
        : { orderBy?: FranchiseIntegrationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FranchiseIntegrationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFranchiseIntegrationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FranchiseIntegration model
   */
  readonly fields: FranchiseIntegrationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FranchiseIntegration.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FranchiseIntegrationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends FranchiseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FranchiseDefaultArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    integration<T extends IntegrationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IntegrationDefaultArgs<ExtArgs>>): Prisma__IntegrationClient<$Result.GetResult<Prisma.$IntegrationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the FranchiseIntegration model
   */
  interface FranchiseIntegrationFieldRefs {
    readonly id: FieldRef<"FranchiseIntegration", 'String'>
    readonly franchiseId: FieldRef<"FranchiseIntegration", 'String'>
    readonly integrationId: FieldRef<"FranchiseIntegration", 'String'>
    readonly active: FieldRef<"FranchiseIntegration", 'Boolean'>
    readonly activatedAt: FieldRef<"FranchiseIntegration", 'DateTime'>
    readonly deactivatedAt: FieldRef<"FranchiseIntegration", 'DateTime'>
    readonly updatedAt: FieldRef<"FranchiseIntegration", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FranchiseIntegration findUnique
   */
  export type FranchiseIntegrationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseIntegration to fetch.
     */
    where: FranchiseIntegrationWhereUniqueInput
  }

  /**
   * FranchiseIntegration findUniqueOrThrow
   */
  export type FranchiseIntegrationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseIntegration to fetch.
     */
    where: FranchiseIntegrationWhereUniqueInput
  }

  /**
   * FranchiseIntegration findFirst
   */
  export type FranchiseIntegrationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseIntegration to fetch.
     */
    where?: FranchiseIntegrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseIntegrations to fetch.
     */
    orderBy?: FranchiseIntegrationOrderByWithRelationInput | FranchiseIntegrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseIntegrations.
     */
    cursor?: FranchiseIntegrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseIntegrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseIntegrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseIntegrations.
     */
    distinct?: FranchiseIntegrationScalarFieldEnum | FranchiseIntegrationScalarFieldEnum[]
  }

  /**
   * FranchiseIntegration findFirstOrThrow
   */
  export type FranchiseIntegrationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseIntegration to fetch.
     */
    where?: FranchiseIntegrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseIntegrations to fetch.
     */
    orderBy?: FranchiseIntegrationOrderByWithRelationInput | FranchiseIntegrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseIntegrations.
     */
    cursor?: FranchiseIntegrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseIntegrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseIntegrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseIntegrations.
     */
    distinct?: FranchiseIntegrationScalarFieldEnum | FranchiseIntegrationScalarFieldEnum[]
  }

  /**
   * FranchiseIntegration findMany
   */
  export type FranchiseIntegrationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseIntegrations to fetch.
     */
    where?: FranchiseIntegrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseIntegrations to fetch.
     */
    orderBy?: FranchiseIntegrationOrderByWithRelationInput | FranchiseIntegrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FranchiseIntegrations.
     */
    cursor?: FranchiseIntegrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseIntegrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseIntegrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseIntegrations.
     */
    distinct?: FranchiseIntegrationScalarFieldEnum | FranchiseIntegrationScalarFieldEnum[]
  }

  /**
   * FranchiseIntegration create
   */
  export type FranchiseIntegrationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    /**
     * The data needed to create a FranchiseIntegration.
     */
    data: XOR<FranchiseIntegrationCreateInput, FranchiseIntegrationUncheckedCreateInput>
  }

  /**
   * FranchiseIntegration createMany
   */
  export type FranchiseIntegrationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FranchiseIntegrations.
     */
    data: FranchiseIntegrationCreateManyInput | FranchiseIntegrationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FranchiseIntegration createManyAndReturn
   */
  export type FranchiseIntegrationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * The data used to create many FranchiseIntegrations.
     */
    data: FranchiseIntegrationCreateManyInput | FranchiseIntegrationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseIntegration update
   */
  export type FranchiseIntegrationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    /**
     * The data needed to update a FranchiseIntegration.
     */
    data: XOR<FranchiseIntegrationUpdateInput, FranchiseIntegrationUncheckedUpdateInput>
    /**
     * Choose, which FranchiseIntegration to update.
     */
    where: FranchiseIntegrationWhereUniqueInput
  }

  /**
   * FranchiseIntegration updateMany
   */
  export type FranchiseIntegrationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FranchiseIntegrations.
     */
    data: XOR<FranchiseIntegrationUpdateManyMutationInput, FranchiseIntegrationUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseIntegrations to update
     */
    where?: FranchiseIntegrationWhereInput
    /**
     * Limit how many FranchiseIntegrations to update.
     */
    limit?: number
  }

  /**
   * FranchiseIntegration updateManyAndReturn
   */
  export type FranchiseIntegrationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * The data used to update FranchiseIntegrations.
     */
    data: XOR<FranchiseIntegrationUpdateManyMutationInput, FranchiseIntegrationUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseIntegrations to update
     */
    where?: FranchiseIntegrationWhereInput
    /**
     * Limit how many FranchiseIntegrations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseIntegration upsert
   */
  export type FranchiseIntegrationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    /**
     * The filter to search for the FranchiseIntegration to update in case it exists.
     */
    where: FranchiseIntegrationWhereUniqueInput
    /**
     * In case the FranchiseIntegration found by the `where` argument doesn't exist, create a new FranchiseIntegration with this data.
     */
    create: XOR<FranchiseIntegrationCreateInput, FranchiseIntegrationUncheckedCreateInput>
    /**
     * In case the FranchiseIntegration was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FranchiseIntegrationUpdateInput, FranchiseIntegrationUncheckedUpdateInput>
  }

  /**
   * FranchiseIntegration delete
   */
  export type FranchiseIntegrationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
    /**
     * Filter which FranchiseIntegration to delete.
     */
    where: FranchiseIntegrationWhereUniqueInput
  }

  /**
   * FranchiseIntegration deleteMany
   */
  export type FranchiseIntegrationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseIntegrations to delete
     */
    where?: FranchiseIntegrationWhereInput
    /**
     * Limit how many FranchiseIntegrations to delete.
     */
    limit?: number
  }

  /**
   * FranchiseIntegration without action
   */
  export type FranchiseIntegrationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseIntegration
     */
    select?: FranchiseIntegrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseIntegration
     */
    omit?: FranchiseIntegrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseIntegrationInclude<ExtArgs> | null
  }


  /**
   * Model FranchiseNote
   */

  export type AggregateFranchiseNote = {
    _count: FranchiseNoteCountAggregateOutputType | null
    _min: FranchiseNoteMinAggregateOutputType | null
    _max: FranchiseNoteMaxAggregateOutputType | null
  }

  export type FranchiseNoteMinAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    authorId: string | null
    content: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FranchiseNoteMaxAggregateOutputType = {
    id: string | null
    franchiseId: string | null
    authorId: string | null
    content: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FranchiseNoteCountAggregateOutputType = {
    id: number
    franchiseId: number
    authorId: number
    content: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FranchiseNoteMinAggregateInputType = {
    id?: true
    franchiseId?: true
    authorId?: true
    content?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FranchiseNoteMaxAggregateInputType = {
    id?: true
    franchiseId?: true
    authorId?: true
    content?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FranchiseNoteCountAggregateInputType = {
    id?: true
    franchiseId?: true
    authorId?: true
    content?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FranchiseNoteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseNote to aggregate.
     */
    where?: FranchiseNoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseNotes to fetch.
     */
    orderBy?: FranchiseNoteOrderByWithRelationInput | FranchiseNoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FranchiseNoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseNotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseNotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FranchiseNotes
    **/
    _count?: true | FranchiseNoteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FranchiseNoteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FranchiseNoteMaxAggregateInputType
  }

  export type GetFranchiseNoteAggregateType<T extends FranchiseNoteAggregateArgs> = {
        [P in keyof T & keyof AggregateFranchiseNote]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFranchiseNote[P]>
      : GetScalarType<T[P], AggregateFranchiseNote[P]>
  }




  export type FranchiseNoteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FranchiseNoteWhereInput
    orderBy?: FranchiseNoteOrderByWithAggregationInput | FranchiseNoteOrderByWithAggregationInput[]
    by: FranchiseNoteScalarFieldEnum[] | FranchiseNoteScalarFieldEnum
    having?: FranchiseNoteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FranchiseNoteCountAggregateInputType | true
    _min?: FranchiseNoteMinAggregateInputType
    _max?: FranchiseNoteMaxAggregateInputType
  }

  export type FranchiseNoteGroupByOutputType = {
    id: string
    franchiseId: string
    authorId: string
    content: string
    createdAt: Date
    updatedAt: Date
    _count: FranchiseNoteCountAggregateOutputType | null
    _min: FranchiseNoteMinAggregateOutputType | null
    _max: FranchiseNoteMaxAggregateOutputType | null
  }

  type GetFranchiseNoteGroupByPayload<T extends FranchiseNoteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FranchiseNoteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FranchiseNoteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FranchiseNoteGroupByOutputType[P]>
            : GetScalarType<T[P], FranchiseNoteGroupByOutputType[P]>
        }
      >
    >


  export type FranchiseNoteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    authorId?: boolean
    content?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseNote"]>

  export type FranchiseNoteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    authorId?: boolean
    content?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseNote"]>

  export type FranchiseNoteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    franchiseId?: boolean
    authorId?: boolean
    content?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["franchiseNote"]>

  export type FranchiseNoteSelectScalar = {
    id?: boolean
    franchiseId?: boolean
    authorId?: boolean
    content?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FranchiseNoteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "franchiseId" | "authorId" | "content" | "createdAt" | "updatedAt", ExtArgs["result"]["franchiseNote"]>
  export type FranchiseNoteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }
  export type FranchiseNoteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }
  export type FranchiseNoteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    franchise?: boolean | FranchiseDefaultArgs<ExtArgs>
    author?: boolean | AnalystDefaultArgs<ExtArgs>
  }

  export type $FranchiseNotePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FranchiseNote"
    objects: {
      franchise: Prisma.$FranchisePayload<ExtArgs>
      author: Prisma.$AnalystPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      franchiseId: string
      authorId: string
      content: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["franchiseNote"]>
    composites: {}
  }

  type FranchiseNoteGetPayload<S extends boolean | null | undefined | FranchiseNoteDefaultArgs> = $Result.GetResult<Prisma.$FranchiseNotePayload, S>

  type FranchiseNoteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FranchiseNoteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FranchiseNoteCountAggregateInputType | true
    }

  export interface FranchiseNoteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FranchiseNote'], meta: { name: 'FranchiseNote' } }
    /**
     * Find zero or one FranchiseNote that matches the filter.
     * @param {FranchiseNoteFindUniqueArgs} args - Arguments to find a FranchiseNote
     * @example
     * // Get one FranchiseNote
     * const franchiseNote = await prisma.franchiseNote.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FranchiseNoteFindUniqueArgs>(args: SelectSubset<T, FranchiseNoteFindUniqueArgs<ExtArgs>>): Prisma__FranchiseNoteClient<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FranchiseNote that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FranchiseNoteFindUniqueOrThrowArgs} args - Arguments to find a FranchiseNote
     * @example
     * // Get one FranchiseNote
     * const franchiseNote = await prisma.franchiseNote.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FranchiseNoteFindUniqueOrThrowArgs>(args: SelectSubset<T, FranchiseNoteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FranchiseNoteClient<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseNote that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseNoteFindFirstArgs} args - Arguments to find a FranchiseNote
     * @example
     * // Get one FranchiseNote
     * const franchiseNote = await prisma.franchiseNote.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FranchiseNoteFindFirstArgs>(args?: SelectSubset<T, FranchiseNoteFindFirstArgs<ExtArgs>>): Prisma__FranchiseNoteClient<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FranchiseNote that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseNoteFindFirstOrThrowArgs} args - Arguments to find a FranchiseNote
     * @example
     * // Get one FranchiseNote
     * const franchiseNote = await prisma.franchiseNote.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FranchiseNoteFindFirstOrThrowArgs>(args?: SelectSubset<T, FranchiseNoteFindFirstOrThrowArgs<ExtArgs>>): Prisma__FranchiseNoteClient<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FranchiseNotes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseNoteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FranchiseNotes
     * const franchiseNotes = await prisma.franchiseNote.findMany()
     * 
     * // Get first 10 FranchiseNotes
     * const franchiseNotes = await prisma.franchiseNote.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const franchiseNoteWithIdOnly = await prisma.franchiseNote.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FranchiseNoteFindManyArgs>(args?: SelectSubset<T, FranchiseNoteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FranchiseNote.
     * @param {FranchiseNoteCreateArgs} args - Arguments to create a FranchiseNote.
     * @example
     * // Create one FranchiseNote
     * const FranchiseNote = await prisma.franchiseNote.create({
     *   data: {
     *     // ... data to create a FranchiseNote
     *   }
     * })
     * 
     */
    create<T extends FranchiseNoteCreateArgs>(args: SelectSubset<T, FranchiseNoteCreateArgs<ExtArgs>>): Prisma__FranchiseNoteClient<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FranchiseNotes.
     * @param {FranchiseNoteCreateManyArgs} args - Arguments to create many FranchiseNotes.
     * @example
     * // Create many FranchiseNotes
     * const franchiseNote = await prisma.franchiseNote.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FranchiseNoteCreateManyArgs>(args?: SelectSubset<T, FranchiseNoteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FranchiseNotes and returns the data saved in the database.
     * @param {FranchiseNoteCreateManyAndReturnArgs} args - Arguments to create many FranchiseNotes.
     * @example
     * // Create many FranchiseNotes
     * const franchiseNote = await prisma.franchiseNote.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FranchiseNotes and only return the `id`
     * const franchiseNoteWithIdOnly = await prisma.franchiseNote.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FranchiseNoteCreateManyAndReturnArgs>(args?: SelectSubset<T, FranchiseNoteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FranchiseNote.
     * @param {FranchiseNoteDeleteArgs} args - Arguments to delete one FranchiseNote.
     * @example
     * // Delete one FranchiseNote
     * const FranchiseNote = await prisma.franchiseNote.delete({
     *   where: {
     *     // ... filter to delete one FranchiseNote
     *   }
     * })
     * 
     */
    delete<T extends FranchiseNoteDeleteArgs>(args: SelectSubset<T, FranchiseNoteDeleteArgs<ExtArgs>>): Prisma__FranchiseNoteClient<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FranchiseNote.
     * @param {FranchiseNoteUpdateArgs} args - Arguments to update one FranchiseNote.
     * @example
     * // Update one FranchiseNote
     * const franchiseNote = await prisma.franchiseNote.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FranchiseNoteUpdateArgs>(args: SelectSubset<T, FranchiseNoteUpdateArgs<ExtArgs>>): Prisma__FranchiseNoteClient<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FranchiseNotes.
     * @param {FranchiseNoteDeleteManyArgs} args - Arguments to filter FranchiseNotes to delete.
     * @example
     * // Delete a few FranchiseNotes
     * const { count } = await prisma.franchiseNote.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FranchiseNoteDeleteManyArgs>(args?: SelectSubset<T, FranchiseNoteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseNotes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseNoteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FranchiseNotes
     * const franchiseNote = await prisma.franchiseNote.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FranchiseNoteUpdateManyArgs>(args: SelectSubset<T, FranchiseNoteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FranchiseNotes and returns the data updated in the database.
     * @param {FranchiseNoteUpdateManyAndReturnArgs} args - Arguments to update many FranchiseNotes.
     * @example
     * // Update many FranchiseNotes
     * const franchiseNote = await prisma.franchiseNote.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FranchiseNotes and only return the `id`
     * const franchiseNoteWithIdOnly = await prisma.franchiseNote.updateManyAndReturn({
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
    updateManyAndReturn<T extends FranchiseNoteUpdateManyAndReturnArgs>(args: SelectSubset<T, FranchiseNoteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FranchiseNote.
     * @param {FranchiseNoteUpsertArgs} args - Arguments to update or create a FranchiseNote.
     * @example
     * // Update or create a FranchiseNote
     * const franchiseNote = await prisma.franchiseNote.upsert({
     *   create: {
     *     // ... data to create a FranchiseNote
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FranchiseNote we want to update
     *   }
     * })
     */
    upsert<T extends FranchiseNoteUpsertArgs>(args: SelectSubset<T, FranchiseNoteUpsertArgs<ExtArgs>>): Prisma__FranchiseNoteClient<$Result.GetResult<Prisma.$FranchiseNotePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FranchiseNotes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseNoteCountArgs} args - Arguments to filter FranchiseNotes to count.
     * @example
     * // Count the number of FranchiseNotes
     * const count = await prisma.franchiseNote.count({
     *   where: {
     *     // ... the filter for the FranchiseNotes we want to count
     *   }
     * })
    **/
    count<T extends FranchiseNoteCountArgs>(
      args?: Subset<T, FranchiseNoteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FranchiseNoteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FranchiseNote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseNoteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FranchiseNoteAggregateArgs>(args: Subset<T, FranchiseNoteAggregateArgs>): Prisma.PrismaPromise<GetFranchiseNoteAggregateType<T>>

    /**
     * Group by FranchiseNote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FranchiseNoteGroupByArgs} args - Group by arguments.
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
      T extends FranchiseNoteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FranchiseNoteGroupByArgs['orderBy'] }
        : { orderBy?: FranchiseNoteGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FranchiseNoteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFranchiseNoteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FranchiseNote model
   */
  readonly fields: FranchiseNoteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FranchiseNote.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FranchiseNoteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    franchise<T extends FranchiseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FranchiseDefaultArgs<ExtArgs>>): Prisma__FranchiseClient<$Result.GetResult<Prisma.$FranchisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    author<T extends AnalystDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnalystDefaultArgs<ExtArgs>>): Prisma__AnalystClient<$Result.GetResult<Prisma.$AnalystPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the FranchiseNote model
   */
  interface FranchiseNoteFieldRefs {
    readonly id: FieldRef<"FranchiseNote", 'String'>
    readonly franchiseId: FieldRef<"FranchiseNote", 'String'>
    readonly authorId: FieldRef<"FranchiseNote", 'String'>
    readonly content: FieldRef<"FranchiseNote", 'String'>
    readonly createdAt: FieldRef<"FranchiseNote", 'DateTime'>
    readonly updatedAt: FieldRef<"FranchiseNote", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FranchiseNote findUnique
   */
  export type FranchiseNoteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseNote to fetch.
     */
    where: FranchiseNoteWhereUniqueInput
  }

  /**
   * FranchiseNote findUniqueOrThrow
   */
  export type FranchiseNoteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseNote to fetch.
     */
    where: FranchiseNoteWhereUniqueInput
  }

  /**
   * FranchiseNote findFirst
   */
  export type FranchiseNoteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseNote to fetch.
     */
    where?: FranchiseNoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseNotes to fetch.
     */
    orderBy?: FranchiseNoteOrderByWithRelationInput | FranchiseNoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseNotes.
     */
    cursor?: FranchiseNoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseNotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseNotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseNotes.
     */
    distinct?: FranchiseNoteScalarFieldEnum | FranchiseNoteScalarFieldEnum[]
  }

  /**
   * FranchiseNote findFirstOrThrow
   */
  export type FranchiseNoteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseNote to fetch.
     */
    where?: FranchiseNoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseNotes to fetch.
     */
    orderBy?: FranchiseNoteOrderByWithRelationInput | FranchiseNoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FranchiseNotes.
     */
    cursor?: FranchiseNoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseNotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseNotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseNotes.
     */
    distinct?: FranchiseNoteScalarFieldEnum | FranchiseNoteScalarFieldEnum[]
  }

  /**
   * FranchiseNote findMany
   */
  export type FranchiseNoteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    /**
     * Filter, which FranchiseNotes to fetch.
     */
    where?: FranchiseNoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FranchiseNotes to fetch.
     */
    orderBy?: FranchiseNoteOrderByWithRelationInput | FranchiseNoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FranchiseNotes.
     */
    cursor?: FranchiseNoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FranchiseNotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FranchiseNotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FranchiseNotes.
     */
    distinct?: FranchiseNoteScalarFieldEnum | FranchiseNoteScalarFieldEnum[]
  }

  /**
   * FranchiseNote create
   */
  export type FranchiseNoteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    /**
     * The data needed to create a FranchiseNote.
     */
    data: XOR<FranchiseNoteCreateInput, FranchiseNoteUncheckedCreateInput>
  }

  /**
   * FranchiseNote createMany
   */
  export type FranchiseNoteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FranchiseNotes.
     */
    data: FranchiseNoteCreateManyInput | FranchiseNoteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FranchiseNote createManyAndReturn
   */
  export type FranchiseNoteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * The data used to create many FranchiseNotes.
     */
    data: FranchiseNoteCreateManyInput | FranchiseNoteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseNote update
   */
  export type FranchiseNoteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    /**
     * The data needed to update a FranchiseNote.
     */
    data: XOR<FranchiseNoteUpdateInput, FranchiseNoteUncheckedUpdateInput>
    /**
     * Choose, which FranchiseNote to update.
     */
    where: FranchiseNoteWhereUniqueInput
  }

  /**
   * FranchiseNote updateMany
   */
  export type FranchiseNoteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FranchiseNotes.
     */
    data: XOR<FranchiseNoteUpdateManyMutationInput, FranchiseNoteUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseNotes to update
     */
    where?: FranchiseNoteWhereInput
    /**
     * Limit how many FranchiseNotes to update.
     */
    limit?: number
  }

  /**
   * FranchiseNote updateManyAndReturn
   */
  export type FranchiseNoteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * The data used to update FranchiseNotes.
     */
    data: XOR<FranchiseNoteUpdateManyMutationInput, FranchiseNoteUncheckedUpdateManyInput>
    /**
     * Filter which FranchiseNotes to update
     */
    where?: FranchiseNoteWhereInput
    /**
     * Limit how many FranchiseNotes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FranchiseNote upsert
   */
  export type FranchiseNoteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    /**
     * The filter to search for the FranchiseNote to update in case it exists.
     */
    where: FranchiseNoteWhereUniqueInput
    /**
     * In case the FranchiseNote found by the `where` argument doesn't exist, create a new FranchiseNote with this data.
     */
    create: XOR<FranchiseNoteCreateInput, FranchiseNoteUncheckedCreateInput>
    /**
     * In case the FranchiseNote was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FranchiseNoteUpdateInput, FranchiseNoteUncheckedUpdateInput>
  }

  /**
   * FranchiseNote delete
   */
  export type FranchiseNoteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
    /**
     * Filter which FranchiseNote to delete.
     */
    where: FranchiseNoteWhereUniqueInput
  }

  /**
   * FranchiseNote deleteMany
   */
  export type FranchiseNoteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FranchiseNotes to delete
     */
    where?: FranchiseNoteWhereInput
    /**
     * Limit how many FranchiseNotes to delete.
     */
    limit?: number
  }

  /**
   * FranchiseNote without action
   */
  export type FranchiseNoteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FranchiseNote
     */
    select?: FranchiseNoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FranchiseNote
     */
    omit?: FranchiseNoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FranchiseNoteInclude<ExtArgs> | null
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


  export const AnalystScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    role: 'role',
    active: 'active',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AnalystScalarFieldEnum = (typeof AnalystScalarFieldEnum)[keyof typeof AnalystScalarFieldEnum]


  export const FranchiseScalarFieldEnum: {
    id: 'id',
    name: 'name',
    specialService: 'specialService',
    active: 'active',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    updatedById: 'updatedById'
  };

  export type FranchiseScalarFieldEnum = (typeof FranchiseScalarFieldEnum)[keyof typeof FranchiseScalarFieldEnum]


  export const FranchiseResponsibilityScalarFieldEnum: {
    id: 'id',
    franchiseId: 'franchiseId',
    mainAnalystId: 'mainAnalystId',
    backupAnalystId: 'backupAnalystId',
    startDate: 'startDate',
    endDate: 'endDate',
    active: 'active',
    updatedAt: 'updatedAt'
  };

  export type FranchiseResponsibilityScalarFieldEnum = (typeof FranchiseResponsibilityScalarFieldEnum)[keyof typeof FranchiseResponsibilityScalarFieldEnum]


  export const FranchiseContactScalarFieldEnum: {
    id: 'id',
    franchiseId: 'franchiseId',
    name: 'name',
    email: 'email',
    phone: 'phone',
    isMainContact: 'isMainContact',
    active: 'active',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    updatedById: 'updatedById'
  };

  export type FranchiseContactScalarFieldEnum = (typeof FranchiseContactScalarFieldEnum)[keyof typeof FranchiseContactScalarFieldEnum]


  export const BusinessRuleScalarFieldEnum: {
    id: 'id',
    franchiseId: 'franchiseId',
    title: 'title',
    category: 'category',
    content: 'content',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    updatedById: 'updatedById'
  };

  export type BusinessRuleScalarFieldEnum = (typeof BusinessRuleScalarFieldEnum)[keyof typeof BusinessRuleScalarFieldEnum]


  export const DocumentScalarFieldEnum: {
    id: 'id',
    franchiseId: 'franchiseId',
    ruleId: 'ruleId',
    customizationId: 'customizationId',
    integrationId: 'integrationId',
    filePath: 'filePath',
    version: 'version',
    uploadedAt: 'uploadedAt',
    updatedAt: 'updatedAt',
    updatedById: 'updatedById'
  };

  export type DocumentScalarFieldEnum = (typeof DocumentScalarFieldEnum)[keyof typeof DocumentScalarFieldEnum]


  export const CustomizationScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    active: 'active',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    authorId: 'authorId'
  };

  export type CustomizationScalarFieldEnum = (typeof CustomizationScalarFieldEnum)[keyof typeof CustomizationScalarFieldEnum]


  export const FranchiseCustomizationScalarFieldEnum: {
    id: 'id',
    franchiseId: 'franchiseId',
    customizationId: 'customizationId',
    active: 'active',
    activatedAt: 'activatedAt',
    deactivatedAt: 'deactivatedAt',
    updatedAt: 'updatedAt'
  };

  export type FranchiseCustomizationScalarFieldEnum = (typeof FranchiseCustomizationScalarFieldEnum)[keyof typeof FranchiseCustomizationScalarFieldEnum]


  export const IntegrationScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    authorId: 'authorId'
  };

  export type IntegrationScalarFieldEnum = (typeof IntegrationScalarFieldEnum)[keyof typeof IntegrationScalarFieldEnum]


  export const FranchiseIntegrationScalarFieldEnum: {
    id: 'id',
    franchiseId: 'franchiseId',
    integrationId: 'integrationId',
    active: 'active',
    activatedAt: 'activatedAt',
    deactivatedAt: 'deactivatedAt',
    updatedAt: 'updatedAt'
  };

  export type FranchiseIntegrationScalarFieldEnum = (typeof FranchiseIntegrationScalarFieldEnum)[keyof typeof FranchiseIntegrationScalarFieldEnum]


  export const FranchiseNoteScalarFieldEnum: {
    id: 'id',
    franchiseId: 'franchiseId',
    authorId: 'authorId',
    content: 'content',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FranchiseNoteScalarFieldEnum = (typeof FranchiseNoteScalarFieldEnum)[keyof typeof FranchiseNoteScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Role[]'
   */
  export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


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


  export type AnalystWhereInput = {
    AND?: AnalystWhereInput | AnalystWhereInput[]
    OR?: AnalystWhereInput[]
    NOT?: AnalystWhereInput | AnalystWhereInput[]
    id?: StringFilter<"Analyst"> | string
    name?: StringFilter<"Analyst"> | string
    email?: StringFilter<"Analyst"> | string
    password?: StringFilter<"Analyst"> | string
    role?: EnumRoleFilter<"Analyst"> | $Enums.Role
    active?: BoolFilter<"Analyst"> | boolean
    createdAt?: DateTimeFilter<"Analyst"> | Date | string
    updatedAt?: DateTimeFilter<"Analyst"> | Date | string
    mainResponsibilities?: FranchiseResponsibilityListRelationFilter
    backupResponsibilities?: FranchiseResponsibilityListRelationFilter
    authoredNotes?: FranchiseNoteListRelationFilter
    updatedFranchises?: FranchiseListRelationFilter
    updatedContacts?: FranchiseContactListRelationFilter
    updatedRules?: BusinessRuleListRelationFilter
    updatedDocuments?: DocumentListRelationFilter
    createdCustomizations?: CustomizationListRelationFilter
    createdIntegrations?: IntegrationListRelationFilter
  }

  export type AnalystOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    mainResponsibilities?: FranchiseResponsibilityOrderByRelationAggregateInput
    backupResponsibilities?: FranchiseResponsibilityOrderByRelationAggregateInput
    authoredNotes?: FranchiseNoteOrderByRelationAggregateInput
    updatedFranchises?: FranchiseOrderByRelationAggregateInput
    updatedContacts?: FranchiseContactOrderByRelationAggregateInput
    updatedRules?: BusinessRuleOrderByRelationAggregateInput
    updatedDocuments?: DocumentOrderByRelationAggregateInput
    createdCustomizations?: CustomizationOrderByRelationAggregateInput
    createdIntegrations?: IntegrationOrderByRelationAggregateInput
  }

  export type AnalystWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: AnalystWhereInput | AnalystWhereInput[]
    OR?: AnalystWhereInput[]
    NOT?: AnalystWhereInput | AnalystWhereInput[]
    name?: StringFilter<"Analyst"> | string
    password?: StringFilter<"Analyst"> | string
    role?: EnumRoleFilter<"Analyst"> | $Enums.Role
    active?: BoolFilter<"Analyst"> | boolean
    createdAt?: DateTimeFilter<"Analyst"> | Date | string
    updatedAt?: DateTimeFilter<"Analyst"> | Date | string
    mainResponsibilities?: FranchiseResponsibilityListRelationFilter
    backupResponsibilities?: FranchiseResponsibilityListRelationFilter
    authoredNotes?: FranchiseNoteListRelationFilter
    updatedFranchises?: FranchiseListRelationFilter
    updatedContacts?: FranchiseContactListRelationFilter
    updatedRules?: BusinessRuleListRelationFilter
    updatedDocuments?: DocumentListRelationFilter
    createdCustomizations?: CustomizationListRelationFilter
    createdIntegrations?: IntegrationListRelationFilter
  }, "id" | "email">

  export type AnalystOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AnalystCountOrderByAggregateInput
    _max?: AnalystMaxOrderByAggregateInput
    _min?: AnalystMinOrderByAggregateInput
  }

  export type AnalystScalarWhereWithAggregatesInput = {
    AND?: AnalystScalarWhereWithAggregatesInput | AnalystScalarWhereWithAggregatesInput[]
    OR?: AnalystScalarWhereWithAggregatesInput[]
    NOT?: AnalystScalarWhereWithAggregatesInput | AnalystScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Analyst"> | string
    name?: StringWithAggregatesFilter<"Analyst"> | string
    email?: StringWithAggregatesFilter<"Analyst"> | string
    password?: StringWithAggregatesFilter<"Analyst"> | string
    role?: EnumRoleWithAggregatesFilter<"Analyst"> | $Enums.Role
    active?: BoolWithAggregatesFilter<"Analyst"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Analyst"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Analyst"> | Date | string
  }

  export type FranchiseWhereInput = {
    AND?: FranchiseWhereInput | FranchiseWhereInput[]
    OR?: FranchiseWhereInput[]
    NOT?: FranchiseWhereInput | FranchiseWhereInput[]
    id?: StringFilter<"Franchise"> | string
    name?: StringFilter<"Franchise"> | string
    specialService?: BoolFilter<"Franchise"> | boolean
    active?: BoolFilter<"Franchise"> | boolean
    createdAt?: DateTimeFilter<"Franchise"> | Date | string
    updatedAt?: DateTimeFilter<"Franchise"> | Date | string
    updatedById?: StringNullableFilter<"Franchise"> | string | null
    lastUpdatedBy?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
    responsibilities?: FranchiseResponsibilityListRelationFilter
    contacts?: FranchiseContactListRelationFilter
    rules?: BusinessRuleListRelationFilter
    documents?: DocumentListRelationFilter
    customizations?: FranchiseCustomizationListRelationFilter
    integrations?: FranchiseIntegrationListRelationFilter
    notes?: FranchiseNoteListRelationFilter
  }

  export type FranchiseOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    specialService?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrderInput | SortOrder
    lastUpdatedBy?: AnalystOrderByWithRelationInput
    responsibilities?: FranchiseResponsibilityOrderByRelationAggregateInput
    contacts?: FranchiseContactOrderByRelationAggregateInput
    rules?: BusinessRuleOrderByRelationAggregateInput
    documents?: DocumentOrderByRelationAggregateInput
    customizations?: FranchiseCustomizationOrderByRelationAggregateInput
    integrations?: FranchiseIntegrationOrderByRelationAggregateInput
    notes?: FranchiseNoteOrderByRelationAggregateInput
  }

  export type FranchiseWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FranchiseWhereInput | FranchiseWhereInput[]
    OR?: FranchiseWhereInput[]
    NOT?: FranchiseWhereInput | FranchiseWhereInput[]
    name?: StringFilter<"Franchise"> | string
    specialService?: BoolFilter<"Franchise"> | boolean
    active?: BoolFilter<"Franchise"> | boolean
    createdAt?: DateTimeFilter<"Franchise"> | Date | string
    updatedAt?: DateTimeFilter<"Franchise"> | Date | string
    updatedById?: StringNullableFilter<"Franchise"> | string | null
    lastUpdatedBy?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
    responsibilities?: FranchiseResponsibilityListRelationFilter
    contacts?: FranchiseContactListRelationFilter
    rules?: BusinessRuleListRelationFilter
    documents?: DocumentListRelationFilter
    customizations?: FranchiseCustomizationListRelationFilter
    integrations?: FranchiseIntegrationListRelationFilter
    notes?: FranchiseNoteListRelationFilter
  }, "id">

  export type FranchiseOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    specialService?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrderInput | SortOrder
    _count?: FranchiseCountOrderByAggregateInput
    _max?: FranchiseMaxOrderByAggregateInput
    _min?: FranchiseMinOrderByAggregateInput
  }

  export type FranchiseScalarWhereWithAggregatesInput = {
    AND?: FranchiseScalarWhereWithAggregatesInput | FranchiseScalarWhereWithAggregatesInput[]
    OR?: FranchiseScalarWhereWithAggregatesInput[]
    NOT?: FranchiseScalarWhereWithAggregatesInput | FranchiseScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Franchise"> | string
    name?: StringWithAggregatesFilter<"Franchise"> | string
    specialService?: BoolWithAggregatesFilter<"Franchise"> | boolean
    active?: BoolWithAggregatesFilter<"Franchise"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Franchise"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Franchise"> | Date | string
    updatedById?: StringNullableWithAggregatesFilter<"Franchise"> | string | null
  }

  export type FranchiseResponsibilityWhereInput = {
    AND?: FranchiseResponsibilityWhereInput | FranchiseResponsibilityWhereInput[]
    OR?: FranchiseResponsibilityWhereInput[]
    NOT?: FranchiseResponsibilityWhereInput | FranchiseResponsibilityWhereInput[]
    id?: StringFilter<"FranchiseResponsibility"> | string
    franchiseId?: StringFilter<"FranchiseResponsibility"> | string
    mainAnalystId?: StringFilter<"FranchiseResponsibility"> | string
    backupAnalystId?: StringNullableFilter<"FranchiseResponsibility"> | string | null
    startDate?: DateTimeFilter<"FranchiseResponsibility"> | Date | string
    endDate?: DateTimeNullableFilter<"FranchiseResponsibility"> | Date | string | null
    active?: BoolFilter<"FranchiseResponsibility"> | boolean
    updatedAt?: DateTimeFilter<"FranchiseResponsibility"> | Date | string
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    mainAnalyst?: XOR<AnalystScalarRelationFilter, AnalystWhereInput>
    backupAnalyst?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
  }

  export type FranchiseResponsibilityOrderByWithRelationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    mainAnalystId?: SortOrder
    backupAnalystId?: SortOrderInput | SortOrder
    startDate?: SortOrder
    endDate?: SortOrderInput | SortOrder
    active?: SortOrder
    updatedAt?: SortOrder
    franchise?: FranchiseOrderByWithRelationInput
    mainAnalyst?: AnalystOrderByWithRelationInput
    backupAnalyst?: AnalystOrderByWithRelationInput
  }

  export type FranchiseResponsibilityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FranchiseResponsibilityWhereInput | FranchiseResponsibilityWhereInput[]
    OR?: FranchiseResponsibilityWhereInput[]
    NOT?: FranchiseResponsibilityWhereInput | FranchiseResponsibilityWhereInput[]
    franchiseId?: StringFilter<"FranchiseResponsibility"> | string
    mainAnalystId?: StringFilter<"FranchiseResponsibility"> | string
    backupAnalystId?: StringNullableFilter<"FranchiseResponsibility"> | string | null
    startDate?: DateTimeFilter<"FranchiseResponsibility"> | Date | string
    endDate?: DateTimeNullableFilter<"FranchiseResponsibility"> | Date | string | null
    active?: BoolFilter<"FranchiseResponsibility"> | boolean
    updatedAt?: DateTimeFilter<"FranchiseResponsibility"> | Date | string
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    mainAnalyst?: XOR<AnalystScalarRelationFilter, AnalystWhereInput>
    backupAnalyst?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
  }, "id">

  export type FranchiseResponsibilityOrderByWithAggregationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    mainAnalystId?: SortOrder
    backupAnalystId?: SortOrderInput | SortOrder
    startDate?: SortOrder
    endDate?: SortOrderInput | SortOrder
    active?: SortOrder
    updatedAt?: SortOrder
    _count?: FranchiseResponsibilityCountOrderByAggregateInput
    _max?: FranchiseResponsibilityMaxOrderByAggregateInput
    _min?: FranchiseResponsibilityMinOrderByAggregateInput
  }

  export type FranchiseResponsibilityScalarWhereWithAggregatesInput = {
    AND?: FranchiseResponsibilityScalarWhereWithAggregatesInput | FranchiseResponsibilityScalarWhereWithAggregatesInput[]
    OR?: FranchiseResponsibilityScalarWhereWithAggregatesInput[]
    NOT?: FranchiseResponsibilityScalarWhereWithAggregatesInput | FranchiseResponsibilityScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FranchiseResponsibility"> | string
    franchiseId?: StringWithAggregatesFilter<"FranchiseResponsibility"> | string
    mainAnalystId?: StringWithAggregatesFilter<"FranchiseResponsibility"> | string
    backupAnalystId?: StringNullableWithAggregatesFilter<"FranchiseResponsibility"> | string | null
    startDate?: DateTimeWithAggregatesFilter<"FranchiseResponsibility"> | Date | string
    endDate?: DateTimeNullableWithAggregatesFilter<"FranchiseResponsibility"> | Date | string | null
    active?: BoolWithAggregatesFilter<"FranchiseResponsibility"> | boolean
    updatedAt?: DateTimeWithAggregatesFilter<"FranchiseResponsibility"> | Date | string
  }

  export type FranchiseContactWhereInput = {
    AND?: FranchiseContactWhereInput | FranchiseContactWhereInput[]
    OR?: FranchiseContactWhereInput[]
    NOT?: FranchiseContactWhereInput | FranchiseContactWhereInput[]
    id?: StringFilter<"FranchiseContact"> | string
    franchiseId?: StringFilter<"FranchiseContact"> | string
    name?: StringFilter<"FranchiseContact"> | string
    email?: StringNullableFilter<"FranchiseContact"> | string | null
    phone?: StringNullableFilter<"FranchiseContact"> | string | null
    isMainContact?: BoolFilter<"FranchiseContact"> | boolean
    active?: BoolFilter<"FranchiseContact"> | boolean
    createdAt?: DateTimeFilter<"FranchiseContact"> | Date | string
    updatedAt?: DateTimeFilter<"FranchiseContact"> | Date | string
    updatedById?: StringNullableFilter<"FranchiseContact"> | string | null
    lastUpdatedBy?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
  }

  export type FranchiseContactOrderByWithRelationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    name?: SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    isMainContact?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrderInput | SortOrder
    lastUpdatedBy?: AnalystOrderByWithRelationInput
    franchise?: FranchiseOrderByWithRelationInput
  }

  export type FranchiseContactWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FranchiseContactWhereInput | FranchiseContactWhereInput[]
    OR?: FranchiseContactWhereInput[]
    NOT?: FranchiseContactWhereInput | FranchiseContactWhereInput[]
    franchiseId?: StringFilter<"FranchiseContact"> | string
    name?: StringFilter<"FranchiseContact"> | string
    email?: StringNullableFilter<"FranchiseContact"> | string | null
    phone?: StringNullableFilter<"FranchiseContact"> | string | null
    isMainContact?: BoolFilter<"FranchiseContact"> | boolean
    active?: BoolFilter<"FranchiseContact"> | boolean
    createdAt?: DateTimeFilter<"FranchiseContact"> | Date | string
    updatedAt?: DateTimeFilter<"FranchiseContact"> | Date | string
    updatedById?: StringNullableFilter<"FranchiseContact"> | string | null
    lastUpdatedBy?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
  }, "id">

  export type FranchiseContactOrderByWithAggregationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    name?: SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    isMainContact?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrderInput | SortOrder
    _count?: FranchiseContactCountOrderByAggregateInput
    _max?: FranchiseContactMaxOrderByAggregateInput
    _min?: FranchiseContactMinOrderByAggregateInput
  }

  export type FranchiseContactScalarWhereWithAggregatesInput = {
    AND?: FranchiseContactScalarWhereWithAggregatesInput | FranchiseContactScalarWhereWithAggregatesInput[]
    OR?: FranchiseContactScalarWhereWithAggregatesInput[]
    NOT?: FranchiseContactScalarWhereWithAggregatesInput | FranchiseContactScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FranchiseContact"> | string
    franchiseId?: StringWithAggregatesFilter<"FranchiseContact"> | string
    name?: StringWithAggregatesFilter<"FranchiseContact"> | string
    email?: StringNullableWithAggregatesFilter<"FranchiseContact"> | string | null
    phone?: StringNullableWithAggregatesFilter<"FranchiseContact"> | string | null
    isMainContact?: BoolWithAggregatesFilter<"FranchiseContact"> | boolean
    active?: BoolWithAggregatesFilter<"FranchiseContact"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"FranchiseContact"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"FranchiseContact"> | Date | string
    updatedById?: StringNullableWithAggregatesFilter<"FranchiseContact"> | string | null
  }

  export type BusinessRuleWhereInput = {
    AND?: BusinessRuleWhereInput | BusinessRuleWhereInput[]
    OR?: BusinessRuleWhereInput[]
    NOT?: BusinessRuleWhereInput | BusinessRuleWhereInput[]
    id?: StringFilter<"BusinessRule"> | string
    franchiseId?: StringFilter<"BusinessRule"> | string
    title?: StringFilter<"BusinessRule"> | string
    category?: StringNullableFilter<"BusinessRule"> | string | null
    content?: StringNullableFilter<"BusinessRule"> | string | null
    createdAt?: DateTimeFilter<"BusinessRule"> | Date | string
    updatedAt?: DateTimeFilter<"BusinessRule"> | Date | string
    updatedById?: StringNullableFilter<"BusinessRule"> | string | null
    lastUpdatedBy?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    documents?: DocumentListRelationFilter
  }

  export type BusinessRuleOrderByWithRelationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    title?: SortOrder
    category?: SortOrderInput | SortOrder
    content?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrderInput | SortOrder
    lastUpdatedBy?: AnalystOrderByWithRelationInput
    franchise?: FranchiseOrderByWithRelationInput
    documents?: DocumentOrderByRelationAggregateInput
  }

  export type BusinessRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BusinessRuleWhereInput | BusinessRuleWhereInput[]
    OR?: BusinessRuleWhereInput[]
    NOT?: BusinessRuleWhereInput | BusinessRuleWhereInput[]
    franchiseId?: StringFilter<"BusinessRule"> | string
    title?: StringFilter<"BusinessRule"> | string
    category?: StringNullableFilter<"BusinessRule"> | string | null
    content?: StringNullableFilter<"BusinessRule"> | string | null
    createdAt?: DateTimeFilter<"BusinessRule"> | Date | string
    updatedAt?: DateTimeFilter<"BusinessRule"> | Date | string
    updatedById?: StringNullableFilter<"BusinessRule"> | string | null
    lastUpdatedBy?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    documents?: DocumentListRelationFilter
  }, "id">

  export type BusinessRuleOrderByWithAggregationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    title?: SortOrder
    category?: SortOrderInput | SortOrder
    content?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrderInput | SortOrder
    _count?: BusinessRuleCountOrderByAggregateInput
    _max?: BusinessRuleMaxOrderByAggregateInput
    _min?: BusinessRuleMinOrderByAggregateInput
  }

  export type BusinessRuleScalarWhereWithAggregatesInput = {
    AND?: BusinessRuleScalarWhereWithAggregatesInput | BusinessRuleScalarWhereWithAggregatesInput[]
    OR?: BusinessRuleScalarWhereWithAggregatesInput[]
    NOT?: BusinessRuleScalarWhereWithAggregatesInput | BusinessRuleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"BusinessRule"> | string
    franchiseId?: StringWithAggregatesFilter<"BusinessRule"> | string
    title?: StringWithAggregatesFilter<"BusinessRule"> | string
    category?: StringNullableWithAggregatesFilter<"BusinessRule"> | string | null
    content?: StringNullableWithAggregatesFilter<"BusinessRule"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"BusinessRule"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"BusinessRule"> | Date | string
    updatedById?: StringNullableWithAggregatesFilter<"BusinessRule"> | string | null
  }

  export type DocumentWhereInput = {
    AND?: DocumentWhereInput | DocumentWhereInput[]
    OR?: DocumentWhereInput[]
    NOT?: DocumentWhereInput | DocumentWhereInput[]
    id?: StringFilter<"Document"> | string
    franchiseId?: StringFilter<"Document"> | string
    ruleId?: StringNullableFilter<"Document"> | string | null
    customizationId?: StringNullableFilter<"Document"> | string | null
    integrationId?: StringNullableFilter<"Document"> | string | null
    filePath?: StringFilter<"Document"> | string
    version?: IntFilter<"Document"> | number
    uploadedAt?: DateTimeFilter<"Document"> | Date | string
    updatedAt?: DateTimeFilter<"Document"> | Date | string
    updatedById?: StringNullableFilter<"Document"> | string | null
    lastUpdatedBy?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    rule?: XOR<BusinessRuleNullableScalarRelationFilter, BusinessRuleWhereInput> | null
    customization?: XOR<CustomizationNullableScalarRelationFilter, CustomizationWhereInput> | null
    integration?: XOR<IntegrationNullableScalarRelationFilter, IntegrationWhereInput> | null
  }

  export type DocumentOrderByWithRelationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    ruleId?: SortOrderInput | SortOrder
    customizationId?: SortOrderInput | SortOrder
    integrationId?: SortOrderInput | SortOrder
    filePath?: SortOrder
    version?: SortOrder
    uploadedAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrderInput | SortOrder
    lastUpdatedBy?: AnalystOrderByWithRelationInput
    franchise?: FranchiseOrderByWithRelationInput
    rule?: BusinessRuleOrderByWithRelationInput
    customization?: CustomizationOrderByWithRelationInput
    integration?: IntegrationOrderByWithRelationInput
  }

  export type DocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DocumentWhereInput | DocumentWhereInput[]
    OR?: DocumentWhereInput[]
    NOT?: DocumentWhereInput | DocumentWhereInput[]
    franchiseId?: StringFilter<"Document"> | string
    ruleId?: StringNullableFilter<"Document"> | string | null
    customizationId?: StringNullableFilter<"Document"> | string | null
    integrationId?: StringNullableFilter<"Document"> | string | null
    filePath?: StringFilter<"Document"> | string
    version?: IntFilter<"Document"> | number
    uploadedAt?: DateTimeFilter<"Document"> | Date | string
    updatedAt?: DateTimeFilter<"Document"> | Date | string
    updatedById?: StringNullableFilter<"Document"> | string | null
    lastUpdatedBy?: XOR<AnalystNullableScalarRelationFilter, AnalystWhereInput> | null
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    rule?: XOR<BusinessRuleNullableScalarRelationFilter, BusinessRuleWhereInput> | null
    customization?: XOR<CustomizationNullableScalarRelationFilter, CustomizationWhereInput> | null
    integration?: XOR<IntegrationNullableScalarRelationFilter, IntegrationWhereInput> | null
  }, "id">

  export type DocumentOrderByWithAggregationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    ruleId?: SortOrderInput | SortOrder
    customizationId?: SortOrderInput | SortOrder
    integrationId?: SortOrderInput | SortOrder
    filePath?: SortOrder
    version?: SortOrder
    uploadedAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrderInput | SortOrder
    _count?: DocumentCountOrderByAggregateInput
    _avg?: DocumentAvgOrderByAggregateInput
    _max?: DocumentMaxOrderByAggregateInput
    _min?: DocumentMinOrderByAggregateInput
    _sum?: DocumentSumOrderByAggregateInput
  }

  export type DocumentScalarWhereWithAggregatesInput = {
    AND?: DocumentScalarWhereWithAggregatesInput | DocumentScalarWhereWithAggregatesInput[]
    OR?: DocumentScalarWhereWithAggregatesInput[]
    NOT?: DocumentScalarWhereWithAggregatesInput | DocumentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Document"> | string
    franchiseId?: StringWithAggregatesFilter<"Document"> | string
    ruleId?: StringNullableWithAggregatesFilter<"Document"> | string | null
    customizationId?: StringNullableWithAggregatesFilter<"Document"> | string | null
    integrationId?: StringNullableWithAggregatesFilter<"Document"> | string | null
    filePath?: StringWithAggregatesFilter<"Document"> | string
    version?: IntWithAggregatesFilter<"Document"> | number
    uploadedAt?: DateTimeWithAggregatesFilter<"Document"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Document"> | Date | string
    updatedById?: StringNullableWithAggregatesFilter<"Document"> | string | null
  }

  export type CustomizationWhereInput = {
    AND?: CustomizationWhereInput | CustomizationWhereInput[]
    OR?: CustomizationWhereInput[]
    NOT?: CustomizationWhereInput | CustomizationWhereInput[]
    id?: StringFilter<"Customization"> | string
    name?: StringFilter<"Customization"> | string
    description?: StringNullableFilter<"Customization"> | string | null
    active?: BoolFilter<"Customization"> | boolean
    createdAt?: DateTimeFilter<"Customization"> | Date | string
    updatedAt?: DateTimeFilter<"Customization"> | Date | string
    authorId?: StringFilter<"Customization"> | string
    author?: XOR<AnalystScalarRelationFilter, AnalystWhereInput>
    franchises?: FranchiseCustomizationListRelationFilter
    documents?: DocumentListRelationFilter
  }

  export type CustomizationOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
    author?: AnalystOrderByWithRelationInput
    franchises?: FranchiseCustomizationOrderByRelationAggregateInput
    documents?: DocumentOrderByRelationAggregateInput
  }

  export type CustomizationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CustomizationWhereInput | CustomizationWhereInput[]
    OR?: CustomizationWhereInput[]
    NOT?: CustomizationWhereInput | CustomizationWhereInput[]
    name?: StringFilter<"Customization"> | string
    description?: StringNullableFilter<"Customization"> | string | null
    active?: BoolFilter<"Customization"> | boolean
    createdAt?: DateTimeFilter<"Customization"> | Date | string
    updatedAt?: DateTimeFilter<"Customization"> | Date | string
    authorId?: StringFilter<"Customization"> | string
    author?: XOR<AnalystScalarRelationFilter, AnalystWhereInput>
    franchises?: FranchiseCustomizationListRelationFilter
    documents?: DocumentListRelationFilter
  }, "id">

  export type CustomizationOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
    _count?: CustomizationCountOrderByAggregateInput
    _max?: CustomizationMaxOrderByAggregateInput
    _min?: CustomizationMinOrderByAggregateInput
  }

  export type CustomizationScalarWhereWithAggregatesInput = {
    AND?: CustomizationScalarWhereWithAggregatesInput | CustomizationScalarWhereWithAggregatesInput[]
    OR?: CustomizationScalarWhereWithAggregatesInput[]
    NOT?: CustomizationScalarWhereWithAggregatesInput | CustomizationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Customization"> | string
    name?: StringWithAggregatesFilter<"Customization"> | string
    description?: StringNullableWithAggregatesFilter<"Customization"> | string | null
    active?: BoolWithAggregatesFilter<"Customization"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Customization"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Customization"> | Date | string
    authorId?: StringWithAggregatesFilter<"Customization"> | string
  }

  export type FranchiseCustomizationWhereInput = {
    AND?: FranchiseCustomizationWhereInput | FranchiseCustomizationWhereInput[]
    OR?: FranchiseCustomizationWhereInput[]
    NOT?: FranchiseCustomizationWhereInput | FranchiseCustomizationWhereInput[]
    id?: StringFilter<"FranchiseCustomization"> | string
    franchiseId?: StringFilter<"FranchiseCustomization"> | string
    customizationId?: StringFilter<"FranchiseCustomization"> | string
    active?: BoolFilter<"FranchiseCustomization"> | boolean
    activatedAt?: DateTimeFilter<"FranchiseCustomization"> | Date | string
    deactivatedAt?: DateTimeNullableFilter<"FranchiseCustomization"> | Date | string | null
    updatedAt?: DateTimeFilter<"FranchiseCustomization"> | Date | string
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    customization?: XOR<CustomizationScalarRelationFilter, CustomizationWhereInput>
  }

  export type FranchiseCustomizationOrderByWithRelationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    customizationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    franchise?: FranchiseOrderByWithRelationInput
    customization?: CustomizationOrderByWithRelationInput
  }

  export type FranchiseCustomizationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FranchiseCustomizationWhereInput | FranchiseCustomizationWhereInput[]
    OR?: FranchiseCustomizationWhereInput[]
    NOT?: FranchiseCustomizationWhereInput | FranchiseCustomizationWhereInput[]
    franchiseId?: StringFilter<"FranchiseCustomization"> | string
    customizationId?: StringFilter<"FranchiseCustomization"> | string
    active?: BoolFilter<"FranchiseCustomization"> | boolean
    activatedAt?: DateTimeFilter<"FranchiseCustomization"> | Date | string
    deactivatedAt?: DateTimeNullableFilter<"FranchiseCustomization"> | Date | string | null
    updatedAt?: DateTimeFilter<"FranchiseCustomization"> | Date | string
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    customization?: XOR<CustomizationScalarRelationFilter, CustomizationWhereInput>
  }, "id">

  export type FranchiseCustomizationOrderByWithAggregationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    customizationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: FranchiseCustomizationCountOrderByAggregateInput
    _max?: FranchiseCustomizationMaxOrderByAggregateInput
    _min?: FranchiseCustomizationMinOrderByAggregateInput
  }

  export type FranchiseCustomizationScalarWhereWithAggregatesInput = {
    AND?: FranchiseCustomizationScalarWhereWithAggregatesInput | FranchiseCustomizationScalarWhereWithAggregatesInput[]
    OR?: FranchiseCustomizationScalarWhereWithAggregatesInput[]
    NOT?: FranchiseCustomizationScalarWhereWithAggregatesInput | FranchiseCustomizationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FranchiseCustomization"> | string
    franchiseId?: StringWithAggregatesFilter<"FranchiseCustomization"> | string
    customizationId?: StringWithAggregatesFilter<"FranchiseCustomization"> | string
    active?: BoolWithAggregatesFilter<"FranchiseCustomization"> | boolean
    activatedAt?: DateTimeWithAggregatesFilter<"FranchiseCustomization"> | Date | string
    deactivatedAt?: DateTimeNullableWithAggregatesFilter<"FranchiseCustomization"> | Date | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"FranchiseCustomization"> | Date | string
  }

  export type IntegrationWhereInput = {
    AND?: IntegrationWhereInput | IntegrationWhereInput[]
    OR?: IntegrationWhereInput[]
    NOT?: IntegrationWhereInput | IntegrationWhereInput[]
    id?: StringFilter<"Integration"> | string
    name?: StringFilter<"Integration"> | string
    description?: StringNullableFilter<"Integration"> | string | null
    createdAt?: DateTimeFilter<"Integration"> | Date | string
    updatedAt?: DateTimeFilter<"Integration"> | Date | string
    authorId?: StringFilter<"Integration"> | string
    author?: XOR<AnalystScalarRelationFilter, AnalystWhereInput>
    franchises?: FranchiseIntegrationListRelationFilter
    documents?: DocumentListRelationFilter
  }

  export type IntegrationOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
    author?: AnalystOrderByWithRelationInput
    franchises?: FranchiseIntegrationOrderByRelationAggregateInput
    documents?: DocumentOrderByRelationAggregateInput
  }

  export type IntegrationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: IntegrationWhereInput | IntegrationWhereInput[]
    OR?: IntegrationWhereInput[]
    NOT?: IntegrationWhereInput | IntegrationWhereInput[]
    name?: StringFilter<"Integration"> | string
    description?: StringNullableFilter<"Integration"> | string | null
    createdAt?: DateTimeFilter<"Integration"> | Date | string
    updatedAt?: DateTimeFilter<"Integration"> | Date | string
    authorId?: StringFilter<"Integration"> | string
    author?: XOR<AnalystScalarRelationFilter, AnalystWhereInput>
    franchises?: FranchiseIntegrationListRelationFilter
    documents?: DocumentListRelationFilter
  }, "id">

  export type IntegrationOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
    _count?: IntegrationCountOrderByAggregateInput
    _max?: IntegrationMaxOrderByAggregateInput
    _min?: IntegrationMinOrderByAggregateInput
  }

  export type IntegrationScalarWhereWithAggregatesInput = {
    AND?: IntegrationScalarWhereWithAggregatesInput | IntegrationScalarWhereWithAggregatesInput[]
    OR?: IntegrationScalarWhereWithAggregatesInput[]
    NOT?: IntegrationScalarWhereWithAggregatesInput | IntegrationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Integration"> | string
    name?: StringWithAggregatesFilter<"Integration"> | string
    description?: StringNullableWithAggregatesFilter<"Integration"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Integration"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Integration"> | Date | string
    authorId?: StringWithAggregatesFilter<"Integration"> | string
  }

  export type FranchiseIntegrationWhereInput = {
    AND?: FranchiseIntegrationWhereInput | FranchiseIntegrationWhereInput[]
    OR?: FranchiseIntegrationWhereInput[]
    NOT?: FranchiseIntegrationWhereInput | FranchiseIntegrationWhereInput[]
    id?: StringFilter<"FranchiseIntegration"> | string
    franchiseId?: StringFilter<"FranchiseIntegration"> | string
    integrationId?: StringFilter<"FranchiseIntegration"> | string
    active?: BoolFilter<"FranchiseIntegration"> | boolean
    activatedAt?: DateTimeFilter<"FranchiseIntegration"> | Date | string
    deactivatedAt?: DateTimeNullableFilter<"FranchiseIntegration"> | Date | string | null
    updatedAt?: DateTimeFilter<"FranchiseIntegration"> | Date | string
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    integration?: XOR<IntegrationScalarRelationFilter, IntegrationWhereInput>
  }

  export type FranchiseIntegrationOrderByWithRelationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    integrationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    franchise?: FranchiseOrderByWithRelationInput
    integration?: IntegrationOrderByWithRelationInput
  }

  export type FranchiseIntegrationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FranchiseIntegrationWhereInput | FranchiseIntegrationWhereInput[]
    OR?: FranchiseIntegrationWhereInput[]
    NOT?: FranchiseIntegrationWhereInput | FranchiseIntegrationWhereInput[]
    franchiseId?: StringFilter<"FranchiseIntegration"> | string
    integrationId?: StringFilter<"FranchiseIntegration"> | string
    active?: BoolFilter<"FranchiseIntegration"> | boolean
    activatedAt?: DateTimeFilter<"FranchiseIntegration"> | Date | string
    deactivatedAt?: DateTimeNullableFilter<"FranchiseIntegration"> | Date | string | null
    updatedAt?: DateTimeFilter<"FranchiseIntegration"> | Date | string
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    integration?: XOR<IntegrationScalarRelationFilter, IntegrationWhereInput>
  }, "id">

  export type FranchiseIntegrationOrderByWithAggregationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    integrationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: FranchiseIntegrationCountOrderByAggregateInput
    _max?: FranchiseIntegrationMaxOrderByAggregateInput
    _min?: FranchiseIntegrationMinOrderByAggregateInput
  }

  export type FranchiseIntegrationScalarWhereWithAggregatesInput = {
    AND?: FranchiseIntegrationScalarWhereWithAggregatesInput | FranchiseIntegrationScalarWhereWithAggregatesInput[]
    OR?: FranchiseIntegrationScalarWhereWithAggregatesInput[]
    NOT?: FranchiseIntegrationScalarWhereWithAggregatesInput | FranchiseIntegrationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FranchiseIntegration"> | string
    franchiseId?: StringWithAggregatesFilter<"FranchiseIntegration"> | string
    integrationId?: StringWithAggregatesFilter<"FranchiseIntegration"> | string
    active?: BoolWithAggregatesFilter<"FranchiseIntegration"> | boolean
    activatedAt?: DateTimeWithAggregatesFilter<"FranchiseIntegration"> | Date | string
    deactivatedAt?: DateTimeNullableWithAggregatesFilter<"FranchiseIntegration"> | Date | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"FranchiseIntegration"> | Date | string
  }

  export type FranchiseNoteWhereInput = {
    AND?: FranchiseNoteWhereInput | FranchiseNoteWhereInput[]
    OR?: FranchiseNoteWhereInput[]
    NOT?: FranchiseNoteWhereInput | FranchiseNoteWhereInput[]
    id?: StringFilter<"FranchiseNote"> | string
    franchiseId?: StringFilter<"FranchiseNote"> | string
    authorId?: StringFilter<"FranchiseNote"> | string
    content?: StringFilter<"FranchiseNote"> | string
    createdAt?: DateTimeFilter<"FranchiseNote"> | Date | string
    updatedAt?: DateTimeFilter<"FranchiseNote"> | Date | string
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    author?: XOR<AnalystScalarRelationFilter, AnalystWhereInput>
  }

  export type FranchiseNoteOrderByWithRelationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    authorId?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    franchise?: FranchiseOrderByWithRelationInput
    author?: AnalystOrderByWithRelationInput
  }

  export type FranchiseNoteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FranchiseNoteWhereInput | FranchiseNoteWhereInput[]
    OR?: FranchiseNoteWhereInput[]
    NOT?: FranchiseNoteWhereInput | FranchiseNoteWhereInput[]
    franchiseId?: StringFilter<"FranchiseNote"> | string
    authorId?: StringFilter<"FranchiseNote"> | string
    content?: StringFilter<"FranchiseNote"> | string
    createdAt?: DateTimeFilter<"FranchiseNote"> | Date | string
    updatedAt?: DateTimeFilter<"FranchiseNote"> | Date | string
    franchise?: XOR<FranchiseScalarRelationFilter, FranchiseWhereInput>
    author?: XOR<AnalystScalarRelationFilter, AnalystWhereInput>
  }, "id">

  export type FranchiseNoteOrderByWithAggregationInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    authorId?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FranchiseNoteCountOrderByAggregateInput
    _max?: FranchiseNoteMaxOrderByAggregateInput
    _min?: FranchiseNoteMinOrderByAggregateInput
  }

  export type FranchiseNoteScalarWhereWithAggregatesInput = {
    AND?: FranchiseNoteScalarWhereWithAggregatesInput | FranchiseNoteScalarWhereWithAggregatesInput[]
    OR?: FranchiseNoteScalarWhereWithAggregatesInput[]
    NOT?: FranchiseNoteScalarWhereWithAggregatesInput | FranchiseNoteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FranchiseNote"> | string
    franchiseId?: StringWithAggregatesFilter<"FranchiseNote"> | string
    authorId?: StringWithAggregatesFilter<"FranchiseNote"> | string
    content?: StringWithAggregatesFilter<"FranchiseNote"> | string
    createdAt?: DateTimeWithAggregatesFilter<"FranchiseNote"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"FranchiseNote"> | Date | string
  }

  export type AnalystCreateInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationUncheckedCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUncheckedUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystCreateManyInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AnalystUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalystUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseCreateInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedFranchisesInput
    responsibilities?: FranchiseResponsibilityCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleCreateNestedManyWithoutFranchiseInput
    documents?: DocumentCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUncheckedCreateInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    responsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactUncheckedCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleUncheckedCreateNestedManyWithoutFranchiseInput
    documents?: DocumentUncheckedCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationUncheckedCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationUncheckedCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedFranchisesNestedInput
    responsibilities?: FranchiseResponsibilityUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    responsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUncheckedUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUncheckedUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseCreateManyInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type FranchiseUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FranchiseResponsibilityCreateInput = {
    id?: string
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutResponsibilitiesInput
    mainAnalyst: AnalystCreateNestedOneWithoutMainResponsibilitiesInput
    backupAnalyst?: AnalystCreateNestedOneWithoutBackupResponsibilitiesInput
  }

  export type FranchiseResponsibilityUncheckedCreateInput = {
    id?: string
    franchiseId: string
    mainAnalystId: string
    backupAnalystId?: string | null
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
  }

  export type FranchiseResponsibilityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutResponsibilitiesNestedInput
    mainAnalyst?: AnalystUpdateOneRequiredWithoutMainResponsibilitiesNestedInput
    backupAnalyst?: AnalystUpdateOneWithoutBackupResponsibilitiesNestedInput
  }

  export type FranchiseResponsibilityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    mainAnalystId?: StringFieldUpdateOperationsInput | string
    backupAnalystId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseResponsibilityCreateManyInput = {
    id?: string
    franchiseId: string
    mainAnalystId: string
    backupAnalystId?: string | null
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
  }

  export type FranchiseResponsibilityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseResponsibilityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    mainAnalystId?: StringFieldUpdateOperationsInput | string
    backupAnalystId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseContactCreateInput = {
    id?: string
    name: string
    email?: string | null
    phone?: string | null
    isMainContact?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedContactsInput
    franchise: FranchiseCreateNestedOneWithoutContactsInput
  }

  export type FranchiseContactUncheckedCreateInput = {
    id?: string
    franchiseId: string
    name: string
    email?: string | null
    phone?: string | null
    isMainContact?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type FranchiseContactUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedContactsNestedInput
    franchise?: FranchiseUpdateOneRequiredWithoutContactsNestedInput
  }

  export type FranchiseContactUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FranchiseContactCreateManyInput = {
    id?: string
    franchiseId: string
    name: string
    email?: string | null
    phone?: string | null
    isMainContact?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type FranchiseContactUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseContactUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BusinessRuleCreateInput = {
    id?: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedRulesInput
    franchise: FranchiseCreateNestedOneWithoutRulesInput
    documents?: DocumentCreateNestedManyWithoutRuleInput
  }

  export type BusinessRuleUncheckedCreateInput = {
    id?: string
    franchiseId: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    documents?: DocumentUncheckedCreateNestedManyWithoutRuleInput
  }

  export type BusinessRuleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedRulesNestedInput
    franchise?: FranchiseUpdateOneRequiredWithoutRulesNestedInput
    documents?: DocumentUpdateManyWithoutRuleNestedInput
  }

  export type BusinessRuleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: DocumentUncheckedUpdateManyWithoutRuleNestedInput
  }

  export type BusinessRuleCreateManyInput = {
    id?: string
    franchiseId: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type BusinessRuleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BusinessRuleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DocumentCreateInput = {
    id?: string
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedDocumentsInput
    franchise: FranchiseCreateNestedOneWithoutDocumentsInput
    rule?: BusinessRuleCreateNestedOneWithoutDocumentsInput
    customization?: CustomizationCreateNestedOneWithoutDocumentsInput
    integration?: IntegrationCreateNestedOneWithoutDocumentsInput
  }

  export type DocumentUncheckedCreateInput = {
    id?: string
    franchiseId: string
    ruleId?: string | null
    customizationId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type DocumentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedDocumentsNestedInput
    franchise?: FranchiseUpdateOneRequiredWithoutDocumentsNestedInput
    rule?: BusinessRuleUpdateOneWithoutDocumentsNestedInput
    customization?: CustomizationUpdateOneWithoutDocumentsNestedInput
    integration?: IntegrationUpdateOneWithoutDocumentsNestedInput
  }

  export type DocumentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DocumentCreateManyInput = {
    id?: string
    franchiseId: string
    ruleId?: string | null
    customizationId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type DocumentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CustomizationCreateInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    author?: AnalystCreateNestedOneWithoutCreatedCustomizationsInput
    franchises?: FranchiseCustomizationCreateNestedManyWithoutCustomizationInput
    documents?: DocumentCreateNestedManyWithoutCustomizationInput
  }

  export type CustomizationUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId?: string
    franchises?: FranchiseCustomizationUncheckedCreateNestedManyWithoutCustomizationInput
    documents?: DocumentUncheckedCreateNestedManyWithoutCustomizationInput
  }

  export type CustomizationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    author?: AnalystUpdateOneRequiredWithoutCreatedCustomizationsNestedInput
    franchises?: FranchiseCustomizationUpdateManyWithoutCustomizationNestedInput
    documents?: DocumentUpdateManyWithoutCustomizationNestedInput
  }

  export type CustomizationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    franchises?: FranchiseCustomizationUncheckedUpdateManyWithoutCustomizationNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutCustomizationNestedInput
  }

  export type CustomizationCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId?: string
  }

  export type CustomizationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CustomizationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
  }

  export type FranchiseCustomizationCreateInput = {
    id?: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutCustomizationsInput
    customization: CustomizationCreateNestedOneWithoutFranchisesInput
  }

  export type FranchiseCustomizationUncheckedCreateInput = {
    id?: string
    franchiseId: string
    customizationId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseCustomizationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutCustomizationsNestedInput
    customization?: CustomizationUpdateOneRequiredWithoutFranchisesNestedInput
  }

  export type FranchiseCustomizationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    customizationId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseCustomizationCreateManyInput = {
    id?: string
    franchiseId: string
    customizationId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseCustomizationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseCustomizationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    customizationId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntegrationCreateInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    author?: AnalystCreateNestedOneWithoutCreatedIntegrationsInput
    franchises?: FranchiseIntegrationCreateNestedManyWithoutIntegrationInput
    documents?: DocumentCreateNestedManyWithoutIntegrationInput
  }

  export type IntegrationUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId?: string
    franchises?: FranchiseIntegrationUncheckedCreateNestedManyWithoutIntegrationInput
    documents?: DocumentUncheckedCreateNestedManyWithoutIntegrationInput
  }

  export type IntegrationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    author?: AnalystUpdateOneRequiredWithoutCreatedIntegrationsNestedInput
    franchises?: FranchiseIntegrationUpdateManyWithoutIntegrationNestedInput
    documents?: DocumentUpdateManyWithoutIntegrationNestedInput
  }

  export type IntegrationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    franchises?: FranchiseIntegrationUncheckedUpdateManyWithoutIntegrationNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutIntegrationNestedInput
  }

  export type IntegrationCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId?: string
  }

  export type IntegrationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntegrationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
  }

  export type FranchiseIntegrationCreateInput = {
    id?: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutIntegrationsInput
    integration: IntegrationCreateNestedOneWithoutFranchisesInput
  }

  export type FranchiseIntegrationUncheckedCreateInput = {
    id?: string
    franchiseId: string
    integrationId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseIntegrationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutIntegrationsNestedInput
    integration?: IntegrationUpdateOneRequiredWithoutFranchisesNestedInput
  }

  export type FranchiseIntegrationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    integrationId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseIntegrationCreateManyInput = {
    id?: string
    franchiseId: string
    integrationId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseIntegrationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseIntegrationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    integrationId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseNoteCreateInput = {
    id?: string
    content: string
    createdAt?: Date | string
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutNotesInput
    author: AnalystCreateNestedOneWithoutAuthoredNotesInput
  }

  export type FranchiseNoteUncheckedCreateInput = {
    id?: string
    franchiseId: string
    authorId: string
    content: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FranchiseNoteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutNotesNestedInput
    author?: AnalystUpdateOneRequiredWithoutAuthoredNotesNestedInput
  }

  export type FranchiseNoteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    authorId?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseNoteCreateManyInput = {
    id?: string
    franchiseId: string
    authorId: string
    content: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FranchiseNoteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseNoteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    authorId?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type FranchiseResponsibilityListRelationFilter = {
    every?: FranchiseResponsibilityWhereInput
    some?: FranchiseResponsibilityWhereInput
    none?: FranchiseResponsibilityWhereInput
  }

  export type FranchiseNoteListRelationFilter = {
    every?: FranchiseNoteWhereInput
    some?: FranchiseNoteWhereInput
    none?: FranchiseNoteWhereInput
  }

  export type FranchiseListRelationFilter = {
    every?: FranchiseWhereInput
    some?: FranchiseWhereInput
    none?: FranchiseWhereInput
  }

  export type FranchiseContactListRelationFilter = {
    every?: FranchiseContactWhereInput
    some?: FranchiseContactWhereInput
    none?: FranchiseContactWhereInput
  }

  export type BusinessRuleListRelationFilter = {
    every?: BusinessRuleWhereInput
    some?: BusinessRuleWhereInput
    none?: BusinessRuleWhereInput
  }

  export type DocumentListRelationFilter = {
    every?: DocumentWhereInput
    some?: DocumentWhereInput
    none?: DocumentWhereInput
  }

  export type CustomizationListRelationFilter = {
    every?: CustomizationWhereInput
    some?: CustomizationWhereInput
    none?: CustomizationWhereInput
  }

  export type IntegrationListRelationFilter = {
    every?: IntegrationWhereInput
    some?: IntegrationWhereInput
    none?: IntegrationWhereInput
  }

  export type FranchiseResponsibilityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FranchiseNoteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FranchiseOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FranchiseContactOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BusinessRuleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DocumentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CustomizationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type IntegrationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnalystCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AnalystMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AnalystMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type StringNullableFilter<$PrismaModel = never> = {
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
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type AnalystNullableScalarRelationFilter = {
    is?: AnalystWhereInput | null
    isNot?: AnalystWhereInput | null
  }

  export type FranchiseCustomizationListRelationFilter = {
    every?: FranchiseCustomizationWhereInput
    some?: FranchiseCustomizationWhereInput
    none?: FranchiseCustomizationWhereInput
  }

  export type FranchiseIntegrationListRelationFilter = {
    every?: FranchiseIntegrationWhereInput
    some?: FranchiseIntegrationWhereInput
    none?: FranchiseIntegrationWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type FranchiseCustomizationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FranchiseIntegrationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FranchiseCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    specialService?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type FranchiseMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    specialService?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type FranchiseMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    specialService?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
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
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type FranchiseScalarRelationFilter = {
    is?: FranchiseWhereInput
    isNot?: FranchiseWhereInput
  }

  export type AnalystScalarRelationFilter = {
    is?: AnalystWhereInput
    isNot?: AnalystWhereInput
  }

  export type FranchiseResponsibilityCountOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    mainAnalystId?: SortOrder
    backupAnalystId?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    active?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseResponsibilityMaxOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    mainAnalystId?: SortOrder
    backupAnalystId?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    active?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseResponsibilityMinOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    mainAnalystId?: SortOrder
    backupAnalystId?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    active?: SortOrder
    updatedAt?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type FranchiseContactCountOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    isMainContact?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type FranchiseContactMaxOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    isMainContact?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type FranchiseContactMinOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    isMainContact?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type BusinessRuleCountOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    title?: SortOrder
    category?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type BusinessRuleMaxOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    title?: SortOrder
    category?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type BusinessRuleMinOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    title?: SortOrder
    category?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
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

  export type BusinessRuleNullableScalarRelationFilter = {
    is?: BusinessRuleWhereInput | null
    isNot?: BusinessRuleWhereInput | null
  }

  export type CustomizationNullableScalarRelationFilter = {
    is?: CustomizationWhereInput | null
    isNot?: CustomizationWhereInput | null
  }

  export type IntegrationNullableScalarRelationFilter = {
    is?: IntegrationWhereInput | null
    isNot?: IntegrationWhereInput | null
  }

  export type DocumentCountOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    ruleId?: SortOrder
    customizationId?: SortOrder
    integrationId?: SortOrder
    filePath?: SortOrder
    version?: SortOrder
    uploadedAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type DocumentAvgOrderByAggregateInput = {
    version?: SortOrder
  }

  export type DocumentMaxOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    ruleId?: SortOrder
    customizationId?: SortOrder
    integrationId?: SortOrder
    filePath?: SortOrder
    version?: SortOrder
    uploadedAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type DocumentMinOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    ruleId?: SortOrder
    customizationId?: SortOrder
    integrationId?: SortOrder
    filePath?: SortOrder
    version?: SortOrder
    uploadedAt?: SortOrder
    updatedAt?: SortOrder
    updatedById?: SortOrder
  }

  export type DocumentSumOrderByAggregateInput = {
    version?: SortOrder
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

  export type CustomizationCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
  }

  export type CustomizationMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
  }

  export type CustomizationMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    active?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
  }

  export type CustomizationScalarRelationFilter = {
    is?: CustomizationWhereInput
    isNot?: CustomizationWhereInput
  }

  export type FranchiseCustomizationCountOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    customizationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseCustomizationMaxOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    customizationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseCustomizationMinOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    customizationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IntegrationCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
  }

  export type IntegrationMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
  }

  export type IntegrationMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
  }

  export type IntegrationScalarRelationFilter = {
    is?: IntegrationWhereInput
    isNot?: IntegrationWhereInput
  }

  export type FranchiseIntegrationCountOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    integrationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseIntegrationMaxOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    integrationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseIntegrationMinOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    integrationId?: SortOrder
    active?: SortOrder
    activatedAt?: SortOrder
    deactivatedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseNoteCountOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    authorId?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseNoteMaxOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    authorId?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseNoteMinOrderByAggregateInput = {
    id?: SortOrder
    franchiseId?: SortOrder
    authorId?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutMainAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput> | FranchiseResponsibilityCreateWithoutMainAnalystInput[] | FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutMainAnalystInput | FranchiseResponsibilityCreateOrConnectWithoutMainAnalystInput[]
    createMany?: FranchiseResponsibilityCreateManyMainAnalystInputEnvelope
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
  }

  export type FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutBackupAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput> | FranchiseResponsibilityCreateWithoutBackupAnalystInput[] | FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutBackupAnalystInput | FranchiseResponsibilityCreateOrConnectWithoutBackupAnalystInput[]
    createMany?: FranchiseResponsibilityCreateManyBackupAnalystInputEnvelope
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
  }

  export type FranchiseNoteCreateNestedManyWithoutAuthorInput = {
    create?: XOR<FranchiseNoteCreateWithoutAuthorInput, FranchiseNoteUncheckedCreateWithoutAuthorInput> | FranchiseNoteCreateWithoutAuthorInput[] | FranchiseNoteUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: FranchiseNoteCreateOrConnectWithoutAuthorInput | FranchiseNoteCreateOrConnectWithoutAuthorInput[]
    createMany?: FranchiseNoteCreateManyAuthorInputEnvelope
    connect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
  }

  export type FranchiseCreateNestedManyWithoutLastUpdatedByInput = {
    create?: XOR<FranchiseCreateWithoutLastUpdatedByInput, FranchiseUncheckedCreateWithoutLastUpdatedByInput> | FranchiseCreateWithoutLastUpdatedByInput[] | FranchiseUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: FranchiseCreateOrConnectWithoutLastUpdatedByInput | FranchiseCreateOrConnectWithoutLastUpdatedByInput[]
    createMany?: FranchiseCreateManyLastUpdatedByInputEnvelope
    connect?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
  }

  export type FranchiseContactCreateNestedManyWithoutLastUpdatedByInput = {
    create?: XOR<FranchiseContactCreateWithoutLastUpdatedByInput, FranchiseContactUncheckedCreateWithoutLastUpdatedByInput> | FranchiseContactCreateWithoutLastUpdatedByInput[] | FranchiseContactUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: FranchiseContactCreateOrConnectWithoutLastUpdatedByInput | FranchiseContactCreateOrConnectWithoutLastUpdatedByInput[]
    createMany?: FranchiseContactCreateManyLastUpdatedByInputEnvelope
    connect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
  }

  export type BusinessRuleCreateNestedManyWithoutLastUpdatedByInput = {
    create?: XOR<BusinessRuleCreateWithoutLastUpdatedByInput, BusinessRuleUncheckedCreateWithoutLastUpdatedByInput> | BusinessRuleCreateWithoutLastUpdatedByInput[] | BusinessRuleUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutLastUpdatedByInput | BusinessRuleCreateOrConnectWithoutLastUpdatedByInput[]
    createMany?: BusinessRuleCreateManyLastUpdatedByInputEnvelope
    connect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
  }

  export type DocumentCreateNestedManyWithoutLastUpdatedByInput = {
    create?: XOR<DocumentCreateWithoutLastUpdatedByInput, DocumentUncheckedCreateWithoutLastUpdatedByInput> | DocumentCreateWithoutLastUpdatedByInput[] | DocumentUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutLastUpdatedByInput | DocumentCreateOrConnectWithoutLastUpdatedByInput[]
    createMany?: DocumentCreateManyLastUpdatedByInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type CustomizationCreateNestedManyWithoutAuthorInput = {
    create?: XOR<CustomizationCreateWithoutAuthorInput, CustomizationUncheckedCreateWithoutAuthorInput> | CustomizationCreateWithoutAuthorInput[] | CustomizationUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CustomizationCreateOrConnectWithoutAuthorInput | CustomizationCreateOrConnectWithoutAuthorInput[]
    createMany?: CustomizationCreateManyAuthorInputEnvelope
    connect?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
  }

  export type IntegrationCreateNestedManyWithoutAuthorInput = {
    create?: XOR<IntegrationCreateWithoutAuthorInput, IntegrationUncheckedCreateWithoutAuthorInput> | IntegrationCreateWithoutAuthorInput[] | IntegrationUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: IntegrationCreateOrConnectWithoutAuthorInput | IntegrationCreateOrConnectWithoutAuthorInput[]
    createMany?: IntegrationCreateManyAuthorInputEnvelope
    connect?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
  }

  export type FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutMainAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput> | FranchiseResponsibilityCreateWithoutMainAnalystInput[] | FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutMainAnalystInput | FranchiseResponsibilityCreateOrConnectWithoutMainAnalystInput[]
    createMany?: FranchiseResponsibilityCreateManyMainAnalystInputEnvelope
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
  }

  export type FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutBackupAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput> | FranchiseResponsibilityCreateWithoutBackupAnalystInput[] | FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutBackupAnalystInput | FranchiseResponsibilityCreateOrConnectWithoutBackupAnalystInput[]
    createMany?: FranchiseResponsibilityCreateManyBackupAnalystInputEnvelope
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
  }

  export type FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: XOR<FranchiseNoteCreateWithoutAuthorInput, FranchiseNoteUncheckedCreateWithoutAuthorInput> | FranchiseNoteCreateWithoutAuthorInput[] | FranchiseNoteUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: FranchiseNoteCreateOrConnectWithoutAuthorInput | FranchiseNoteCreateOrConnectWithoutAuthorInput[]
    createMany?: FranchiseNoteCreateManyAuthorInputEnvelope
    connect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
  }

  export type FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput = {
    create?: XOR<FranchiseCreateWithoutLastUpdatedByInput, FranchiseUncheckedCreateWithoutLastUpdatedByInput> | FranchiseCreateWithoutLastUpdatedByInput[] | FranchiseUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: FranchiseCreateOrConnectWithoutLastUpdatedByInput | FranchiseCreateOrConnectWithoutLastUpdatedByInput[]
    createMany?: FranchiseCreateManyLastUpdatedByInputEnvelope
    connect?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
  }

  export type FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput = {
    create?: XOR<FranchiseContactCreateWithoutLastUpdatedByInput, FranchiseContactUncheckedCreateWithoutLastUpdatedByInput> | FranchiseContactCreateWithoutLastUpdatedByInput[] | FranchiseContactUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: FranchiseContactCreateOrConnectWithoutLastUpdatedByInput | FranchiseContactCreateOrConnectWithoutLastUpdatedByInput[]
    createMany?: FranchiseContactCreateManyLastUpdatedByInputEnvelope
    connect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
  }

  export type BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput = {
    create?: XOR<BusinessRuleCreateWithoutLastUpdatedByInput, BusinessRuleUncheckedCreateWithoutLastUpdatedByInput> | BusinessRuleCreateWithoutLastUpdatedByInput[] | BusinessRuleUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutLastUpdatedByInput | BusinessRuleCreateOrConnectWithoutLastUpdatedByInput[]
    createMany?: BusinessRuleCreateManyLastUpdatedByInputEnvelope
    connect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
  }

  export type DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput = {
    create?: XOR<DocumentCreateWithoutLastUpdatedByInput, DocumentUncheckedCreateWithoutLastUpdatedByInput> | DocumentCreateWithoutLastUpdatedByInput[] | DocumentUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutLastUpdatedByInput | DocumentCreateOrConnectWithoutLastUpdatedByInput[]
    createMany?: DocumentCreateManyLastUpdatedByInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type CustomizationUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: XOR<CustomizationCreateWithoutAuthorInput, CustomizationUncheckedCreateWithoutAuthorInput> | CustomizationCreateWithoutAuthorInput[] | CustomizationUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CustomizationCreateOrConnectWithoutAuthorInput | CustomizationCreateOrConnectWithoutAuthorInput[]
    createMany?: CustomizationCreateManyAuthorInputEnvelope
    connect?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
  }

  export type IntegrationUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: XOR<IntegrationCreateWithoutAuthorInput, IntegrationUncheckedCreateWithoutAuthorInput> | IntegrationCreateWithoutAuthorInput[] | IntegrationUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: IntegrationCreateOrConnectWithoutAuthorInput | IntegrationCreateOrConnectWithoutAuthorInput[]
    createMany?: IntegrationCreateManyAuthorInputEnvelope
    connect?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutMainAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput> | FranchiseResponsibilityCreateWithoutMainAnalystInput[] | FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutMainAnalystInput | FranchiseResponsibilityCreateOrConnectWithoutMainAnalystInput[]
    upsert?: FranchiseResponsibilityUpsertWithWhereUniqueWithoutMainAnalystInput | FranchiseResponsibilityUpsertWithWhereUniqueWithoutMainAnalystInput[]
    createMany?: FranchiseResponsibilityCreateManyMainAnalystInputEnvelope
    set?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    disconnect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    delete?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    update?: FranchiseResponsibilityUpdateWithWhereUniqueWithoutMainAnalystInput | FranchiseResponsibilityUpdateWithWhereUniqueWithoutMainAnalystInput[]
    updateMany?: FranchiseResponsibilityUpdateManyWithWhereWithoutMainAnalystInput | FranchiseResponsibilityUpdateManyWithWhereWithoutMainAnalystInput[]
    deleteMany?: FranchiseResponsibilityScalarWhereInput | FranchiseResponsibilityScalarWhereInput[]
  }

  export type FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutBackupAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput> | FranchiseResponsibilityCreateWithoutBackupAnalystInput[] | FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutBackupAnalystInput | FranchiseResponsibilityCreateOrConnectWithoutBackupAnalystInput[]
    upsert?: FranchiseResponsibilityUpsertWithWhereUniqueWithoutBackupAnalystInput | FranchiseResponsibilityUpsertWithWhereUniqueWithoutBackupAnalystInput[]
    createMany?: FranchiseResponsibilityCreateManyBackupAnalystInputEnvelope
    set?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    disconnect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    delete?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    update?: FranchiseResponsibilityUpdateWithWhereUniqueWithoutBackupAnalystInput | FranchiseResponsibilityUpdateWithWhereUniqueWithoutBackupAnalystInput[]
    updateMany?: FranchiseResponsibilityUpdateManyWithWhereWithoutBackupAnalystInput | FranchiseResponsibilityUpdateManyWithWhereWithoutBackupAnalystInput[]
    deleteMany?: FranchiseResponsibilityScalarWhereInput | FranchiseResponsibilityScalarWhereInput[]
  }

  export type FranchiseNoteUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<FranchiseNoteCreateWithoutAuthorInput, FranchiseNoteUncheckedCreateWithoutAuthorInput> | FranchiseNoteCreateWithoutAuthorInput[] | FranchiseNoteUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: FranchiseNoteCreateOrConnectWithoutAuthorInput | FranchiseNoteCreateOrConnectWithoutAuthorInput[]
    upsert?: FranchiseNoteUpsertWithWhereUniqueWithoutAuthorInput | FranchiseNoteUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: FranchiseNoteCreateManyAuthorInputEnvelope
    set?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    disconnect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    delete?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    connect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    update?: FranchiseNoteUpdateWithWhereUniqueWithoutAuthorInput | FranchiseNoteUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: FranchiseNoteUpdateManyWithWhereWithoutAuthorInput | FranchiseNoteUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: FranchiseNoteScalarWhereInput | FranchiseNoteScalarWhereInput[]
  }

  export type FranchiseUpdateManyWithoutLastUpdatedByNestedInput = {
    create?: XOR<FranchiseCreateWithoutLastUpdatedByInput, FranchiseUncheckedCreateWithoutLastUpdatedByInput> | FranchiseCreateWithoutLastUpdatedByInput[] | FranchiseUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: FranchiseCreateOrConnectWithoutLastUpdatedByInput | FranchiseCreateOrConnectWithoutLastUpdatedByInput[]
    upsert?: FranchiseUpsertWithWhereUniqueWithoutLastUpdatedByInput | FranchiseUpsertWithWhereUniqueWithoutLastUpdatedByInput[]
    createMany?: FranchiseCreateManyLastUpdatedByInputEnvelope
    set?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
    disconnect?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
    delete?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
    connect?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
    update?: FranchiseUpdateWithWhereUniqueWithoutLastUpdatedByInput | FranchiseUpdateWithWhereUniqueWithoutLastUpdatedByInput[]
    updateMany?: FranchiseUpdateManyWithWhereWithoutLastUpdatedByInput | FranchiseUpdateManyWithWhereWithoutLastUpdatedByInput[]
    deleteMany?: FranchiseScalarWhereInput | FranchiseScalarWhereInput[]
  }

  export type FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput = {
    create?: XOR<FranchiseContactCreateWithoutLastUpdatedByInput, FranchiseContactUncheckedCreateWithoutLastUpdatedByInput> | FranchiseContactCreateWithoutLastUpdatedByInput[] | FranchiseContactUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: FranchiseContactCreateOrConnectWithoutLastUpdatedByInput | FranchiseContactCreateOrConnectWithoutLastUpdatedByInput[]
    upsert?: FranchiseContactUpsertWithWhereUniqueWithoutLastUpdatedByInput | FranchiseContactUpsertWithWhereUniqueWithoutLastUpdatedByInput[]
    createMany?: FranchiseContactCreateManyLastUpdatedByInputEnvelope
    set?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    disconnect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    delete?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    connect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    update?: FranchiseContactUpdateWithWhereUniqueWithoutLastUpdatedByInput | FranchiseContactUpdateWithWhereUniqueWithoutLastUpdatedByInput[]
    updateMany?: FranchiseContactUpdateManyWithWhereWithoutLastUpdatedByInput | FranchiseContactUpdateManyWithWhereWithoutLastUpdatedByInput[]
    deleteMany?: FranchiseContactScalarWhereInput | FranchiseContactScalarWhereInput[]
  }

  export type BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput = {
    create?: XOR<BusinessRuleCreateWithoutLastUpdatedByInput, BusinessRuleUncheckedCreateWithoutLastUpdatedByInput> | BusinessRuleCreateWithoutLastUpdatedByInput[] | BusinessRuleUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutLastUpdatedByInput | BusinessRuleCreateOrConnectWithoutLastUpdatedByInput[]
    upsert?: BusinessRuleUpsertWithWhereUniqueWithoutLastUpdatedByInput | BusinessRuleUpsertWithWhereUniqueWithoutLastUpdatedByInput[]
    createMany?: BusinessRuleCreateManyLastUpdatedByInputEnvelope
    set?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    disconnect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    delete?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    connect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    update?: BusinessRuleUpdateWithWhereUniqueWithoutLastUpdatedByInput | BusinessRuleUpdateWithWhereUniqueWithoutLastUpdatedByInput[]
    updateMany?: BusinessRuleUpdateManyWithWhereWithoutLastUpdatedByInput | BusinessRuleUpdateManyWithWhereWithoutLastUpdatedByInput[]
    deleteMany?: BusinessRuleScalarWhereInput | BusinessRuleScalarWhereInput[]
  }

  export type DocumentUpdateManyWithoutLastUpdatedByNestedInput = {
    create?: XOR<DocumentCreateWithoutLastUpdatedByInput, DocumentUncheckedCreateWithoutLastUpdatedByInput> | DocumentCreateWithoutLastUpdatedByInput[] | DocumentUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutLastUpdatedByInput | DocumentCreateOrConnectWithoutLastUpdatedByInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutLastUpdatedByInput | DocumentUpsertWithWhereUniqueWithoutLastUpdatedByInput[]
    createMany?: DocumentCreateManyLastUpdatedByInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutLastUpdatedByInput | DocumentUpdateWithWhereUniqueWithoutLastUpdatedByInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutLastUpdatedByInput | DocumentUpdateManyWithWhereWithoutLastUpdatedByInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type CustomizationUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<CustomizationCreateWithoutAuthorInput, CustomizationUncheckedCreateWithoutAuthorInput> | CustomizationCreateWithoutAuthorInput[] | CustomizationUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CustomizationCreateOrConnectWithoutAuthorInput | CustomizationCreateOrConnectWithoutAuthorInput[]
    upsert?: CustomizationUpsertWithWhereUniqueWithoutAuthorInput | CustomizationUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: CustomizationCreateManyAuthorInputEnvelope
    set?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
    disconnect?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
    delete?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
    connect?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
    update?: CustomizationUpdateWithWhereUniqueWithoutAuthorInput | CustomizationUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: CustomizationUpdateManyWithWhereWithoutAuthorInput | CustomizationUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: CustomizationScalarWhereInput | CustomizationScalarWhereInput[]
  }

  export type IntegrationUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<IntegrationCreateWithoutAuthorInput, IntegrationUncheckedCreateWithoutAuthorInput> | IntegrationCreateWithoutAuthorInput[] | IntegrationUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: IntegrationCreateOrConnectWithoutAuthorInput | IntegrationCreateOrConnectWithoutAuthorInput[]
    upsert?: IntegrationUpsertWithWhereUniqueWithoutAuthorInput | IntegrationUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: IntegrationCreateManyAuthorInputEnvelope
    set?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
    disconnect?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
    delete?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
    connect?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
    update?: IntegrationUpdateWithWhereUniqueWithoutAuthorInput | IntegrationUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: IntegrationUpdateManyWithWhereWithoutAuthorInput | IntegrationUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: IntegrationScalarWhereInput | IntegrationScalarWhereInput[]
  }

  export type FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutMainAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput> | FranchiseResponsibilityCreateWithoutMainAnalystInput[] | FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutMainAnalystInput | FranchiseResponsibilityCreateOrConnectWithoutMainAnalystInput[]
    upsert?: FranchiseResponsibilityUpsertWithWhereUniqueWithoutMainAnalystInput | FranchiseResponsibilityUpsertWithWhereUniqueWithoutMainAnalystInput[]
    createMany?: FranchiseResponsibilityCreateManyMainAnalystInputEnvelope
    set?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    disconnect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    delete?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    update?: FranchiseResponsibilityUpdateWithWhereUniqueWithoutMainAnalystInput | FranchiseResponsibilityUpdateWithWhereUniqueWithoutMainAnalystInput[]
    updateMany?: FranchiseResponsibilityUpdateManyWithWhereWithoutMainAnalystInput | FranchiseResponsibilityUpdateManyWithWhereWithoutMainAnalystInput[]
    deleteMany?: FranchiseResponsibilityScalarWhereInput | FranchiseResponsibilityScalarWhereInput[]
  }

  export type FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutBackupAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput> | FranchiseResponsibilityCreateWithoutBackupAnalystInput[] | FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutBackupAnalystInput | FranchiseResponsibilityCreateOrConnectWithoutBackupAnalystInput[]
    upsert?: FranchiseResponsibilityUpsertWithWhereUniqueWithoutBackupAnalystInput | FranchiseResponsibilityUpsertWithWhereUniqueWithoutBackupAnalystInput[]
    createMany?: FranchiseResponsibilityCreateManyBackupAnalystInputEnvelope
    set?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    disconnect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    delete?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    update?: FranchiseResponsibilityUpdateWithWhereUniqueWithoutBackupAnalystInput | FranchiseResponsibilityUpdateWithWhereUniqueWithoutBackupAnalystInput[]
    updateMany?: FranchiseResponsibilityUpdateManyWithWhereWithoutBackupAnalystInput | FranchiseResponsibilityUpdateManyWithWhereWithoutBackupAnalystInput[]
    deleteMany?: FranchiseResponsibilityScalarWhereInput | FranchiseResponsibilityScalarWhereInput[]
  }

  export type FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<FranchiseNoteCreateWithoutAuthorInput, FranchiseNoteUncheckedCreateWithoutAuthorInput> | FranchiseNoteCreateWithoutAuthorInput[] | FranchiseNoteUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: FranchiseNoteCreateOrConnectWithoutAuthorInput | FranchiseNoteCreateOrConnectWithoutAuthorInput[]
    upsert?: FranchiseNoteUpsertWithWhereUniqueWithoutAuthorInput | FranchiseNoteUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: FranchiseNoteCreateManyAuthorInputEnvelope
    set?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    disconnect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    delete?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    connect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    update?: FranchiseNoteUpdateWithWhereUniqueWithoutAuthorInput | FranchiseNoteUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: FranchiseNoteUpdateManyWithWhereWithoutAuthorInput | FranchiseNoteUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: FranchiseNoteScalarWhereInput | FranchiseNoteScalarWhereInput[]
  }

  export type FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput = {
    create?: XOR<FranchiseCreateWithoutLastUpdatedByInput, FranchiseUncheckedCreateWithoutLastUpdatedByInput> | FranchiseCreateWithoutLastUpdatedByInput[] | FranchiseUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: FranchiseCreateOrConnectWithoutLastUpdatedByInput | FranchiseCreateOrConnectWithoutLastUpdatedByInput[]
    upsert?: FranchiseUpsertWithWhereUniqueWithoutLastUpdatedByInput | FranchiseUpsertWithWhereUniqueWithoutLastUpdatedByInput[]
    createMany?: FranchiseCreateManyLastUpdatedByInputEnvelope
    set?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
    disconnect?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
    delete?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
    connect?: FranchiseWhereUniqueInput | FranchiseWhereUniqueInput[]
    update?: FranchiseUpdateWithWhereUniqueWithoutLastUpdatedByInput | FranchiseUpdateWithWhereUniqueWithoutLastUpdatedByInput[]
    updateMany?: FranchiseUpdateManyWithWhereWithoutLastUpdatedByInput | FranchiseUpdateManyWithWhereWithoutLastUpdatedByInput[]
    deleteMany?: FranchiseScalarWhereInput | FranchiseScalarWhereInput[]
  }

  export type FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput = {
    create?: XOR<FranchiseContactCreateWithoutLastUpdatedByInput, FranchiseContactUncheckedCreateWithoutLastUpdatedByInput> | FranchiseContactCreateWithoutLastUpdatedByInput[] | FranchiseContactUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: FranchiseContactCreateOrConnectWithoutLastUpdatedByInput | FranchiseContactCreateOrConnectWithoutLastUpdatedByInput[]
    upsert?: FranchiseContactUpsertWithWhereUniqueWithoutLastUpdatedByInput | FranchiseContactUpsertWithWhereUniqueWithoutLastUpdatedByInput[]
    createMany?: FranchiseContactCreateManyLastUpdatedByInputEnvelope
    set?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    disconnect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    delete?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    connect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    update?: FranchiseContactUpdateWithWhereUniqueWithoutLastUpdatedByInput | FranchiseContactUpdateWithWhereUniqueWithoutLastUpdatedByInput[]
    updateMany?: FranchiseContactUpdateManyWithWhereWithoutLastUpdatedByInput | FranchiseContactUpdateManyWithWhereWithoutLastUpdatedByInput[]
    deleteMany?: FranchiseContactScalarWhereInput | FranchiseContactScalarWhereInput[]
  }

  export type BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput = {
    create?: XOR<BusinessRuleCreateWithoutLastUpdatedByInput, BusinessRuleUncheckedCreateWithoutLastUpdatedByInput> | BusinessRuleCreateWithoutLastUpdatedByInput[] | BusinessRuleUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutLastUpdatedByInput | BusinessRuleCreateOrConnectWithoutLastUpdatedByInput[]
    upsert?: BusinessRuleUpsertWithWhereUniqueWithoutLastUpdatedByInput | BusinessRuleUpsertWithWhereUniqueWithoutLastUpdatedByInput[]
    createMany?: BusinessRuleCreateManyLastUpdatedByInputEnvelope
    set?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    disconnect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    delete?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    connect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    update?: BusinessRuleUpdateWithWhereUniqueWithoutLastUpdatedByInput | BusinessRuleUpdateWithWhereUniqueWithoutLastUpdatedByInput[]
    updateMany?: BusinessRuleUpdateManyWithWhereWithoutLastUpdatedByInput | BusinessRuleUpdateManyWithWhereWithoutLastUpdatedByInput[]
    deleteMany?: BusinessRuleScalarWhereInput | BusinessRuleScalarWhereInput[]
  }

  export type DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput = {
    create?: XOR<DocumentCreateWithoutLastUpdatedByInput, DocumentUncheckedCreateWithoutLastUpdatedByInput> | DocumentCreateWithoutLastUpdatedByInput[] | DocumentUncheckedCreateWithoutLastUpdatedByInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutLastUpdatedByInput | DocumentCreateOrConnectWithoutLastUpdatedByInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutLastUpdatedByInput | DocumentUpsertWithWhereUniqueWithoutLastUpdatedByInput[]
    createMany?: DocumentCreateManyLastUpdatedByInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutLastUpdatedByInput | DocumentUpdateWithWhereUniqueWithoutLastUpdatedByInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutLastUpdatedByInput | DocumentUpdateManyWithWhereWithoutLastUpdatedByInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type CustomizationUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<CustomizationCreateWithoutAuthorInput, CustomizationUncheckedCreateWithoutAuthorInput> | CustomizationCreateWithoutAuthorInput[] | CustomizationUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CustomizationCreateOrConnectWithoutAuthorInput | CustomizationCreateOrConnectWithoutAuthorInput[]
    upsert?: CustomizationUpsertWithWhereUniqueWithoutAuthorInput | CustomizationUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: CustomizationCreateManyAuthorInputEnvelope
    set?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
    disconnect?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
    delete?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
    connect?: CustomizationWhereUniqueInput | CustomizationWhereUniqueInput[]
    update?: CustomizationUpdateWithWhereUniqueWithoutAuthorInput | CustomizationUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: CustomizationUpdateManyWithWhereWithoutAuthorInput | CustomizationUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: CustomizationScalarWhereInput | CustomizationScalarWhereInput[]
  }

  export type IntegrationUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<IntegrationCreateWithoutAuthorInput, IntegrationUncheckedCreateWithoutAuthorInput> | IntegrationCreateWithoutAuthorInput[] | IntegrationUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: IntegrationCreateOrConnectWithoutAuthorInput | IntegrationCreateOrConnectWithoutAuthorInput[]
    upsert?: IntegrationUpsertWithWhereUniqueWithoutAuthorInput | IntegrationUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: IntegrationCreateManyAuthorInputEnvelope
    set?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
    disconnect?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
    delete?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
    connect?: IntegrationWhereUniqueInput | IntegrationWhereUniqueInput[]
    update?: IntegrationUpdateWithWhereUniqueWithoutAuthorInput | IntegrationUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: IntegrationUpdateManyWithWhereWithoutAuthorInput | IntegrationUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: IntegrationScalarWhereInput | IntegrationScalarWhereInput[]
  }

  export type AnalystCreateNestedOneWithoutUpdatedFranchisesInput = {
    create?: XOR<AnalystCreateWithoutUpdatedFranchisesInput, AnalystUncheckedCreateWithoutUpdatedFranchisesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutUpdatedFranchisesInput
    connect?: AnalystWhereUniqueInput
  }

  export type FranchiseResponsibilityCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutFranchiseInput, FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput> | FranchiseResponsibilityCreateWithoutFranchiseInput[] | FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutFranchiseInput | FranchiseResponsibilityCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseResponsibilityCreateManyFranchiseInputEnvelope
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
  }

  export type FranchiseContactCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseContactCreateWithoutFranchiseInput, FranchiseContactUncheckedCreateWithoutFranchiseInput> | FranchiseContactCreateWithoutFranchiseInput[] | FranchiseContactUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseContactCreateOrConnectWithoutFranchiseInput | FranchiseContactCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseContactCreateManyFranchiseInputEnvelope
    connect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
  }

  export type BusinessRuleCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<BusinessRuleCreateWithoutFranchiseInput, BusinessRuleUncheckedCreateWithoutFranchiseInput> | BusinessRuleCreateWithoutFranchiseInput[] | BusinessRuleUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutFranchiseInput | BusinessRuleCreateOrConnectWithoutFranchiseInput[]
    createMany?: BusinessRuleCreateManyFranchiseInputEnvelope
    connect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
  }

  export type DocumentCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<DocumentCreateWithoutFranchiseInput, DocumentUncheckedCreateWithoutFranchiseInput> | DocumentCreateWithoutFranchiseInput[] | DocumentUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutFranchiseInput | DocumentCreateOrConnectWithoutFranchiseInput[]
    createMany?: DocumentCreateManyFranchiseInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type FranchiseCustomizationCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseCustomizationCreateWithoutFranchiseInput, FranchiseCustomizationUncheckedCreateWithoutFranchiseInput> | FranchiseCustomizationCreateWithoutFranchiseInput[] | FranchiseCustomizationUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseCustomizationCreateOrConnectWithoutFranchiseInput | FranchiseCustomizationCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseCustomizationCreateManyFranchiseInputEnvelope
    connect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
  }

  export type FranchiseIntegrationCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseIntegrationCreateWithoutFranchiseInput, FranchiseIntegrationUncheckedCreateWithoutFranchiseInput> | FranchiseIntegrationCreateWithoutFranchiseInput[] | FranchiseIntegrationUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseIntegrationCreateOrConnectWithoutFranchiseInput | FranchiseIntegrationCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseIntegrationCreateManyFranchiseInputEnvelope
    connect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
  }

  export type FranchiseNoteCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseNoteCreateWithoutFranchiseInput, FranchiseNoteUncheckedCreateWithoutFranchiseInput> | FranchiseNoteCreateWithoutFranchiseInput[] | FranchiseNoteUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseNoteCreateOrConnectWithoutFranchiseInput | FranchiseNoteCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseNoteCreateManyFranchiseInputEnvelope
    connect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
  }

  export type FranchiseResponsibilityUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutFranchiseInput, FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput> | FranchiseResponsibilityCreateWithoutFranchiseInput[] | FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutFranchiseInput | FranchiseResponsibilityCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseResponsibilityCreateManyFranchiseInputEnvelope
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
  }

  export type FranchiseContactUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseContactCreateWithoutFranchiseInput, FranchiseContactUncheckedCreateWithoutFranchiseInput> | FranchiseContactCreateWithoutFranchiseInput[] | FranchiseContactUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseContactCreateOrConnectWithoutFranchiseInput | FranchiseContactCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseContactCreateManyFranchiseInputEnvelope
    connect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
  }

  export type BusinessRuleUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<BusinessRuleCreateWithoutFranchiseInput, BusinessRuleUncheckedCreateWithoutFranchiseInput> | BusinessRuleCreateWithoutFranchiseInput[] | BusinessRuleUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutFranchiseInput | BusinessRuleCreateOrConnectWithoutFranchiseInput[]
    createMany?: BusinessRuleCreateManyFranchiseInputEnvelope
    connect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
  }

  export type DocumentUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<DocumentCreateWithoutFranchiseInput, DocumentUncheckedCreateWithoutFranchiseInput> | DocumentCreateWithoutFranchiseInput[] | DocumentUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutFranchiseInput | DocumentCreateOrConnectWithoutFranchiseInput[]
    createMany?: DocumentCreateManyFranchiseInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type FranchiseCustomizationUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseCustomizationCreateWithoutFranchiseInput, FranchiseCustomizationUncheckedCreateWithoutFranchiseInput> | FranchiseCustomizationCreateWithoutFranchiseInput[] | FranchiseCustomizationUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseCustomizationCreateOrConnectWithoutFranchiseInput | FranchiseCustomizationCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseCustomizationCreateManyFranchiseInputEnvelope
    connect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
  }

  export type FranchiseIntegrationUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseIntegrationCreateWithoutFranchiseInput, FranchiseIntegrationUncheckedCreateWithoutFranchiseInput> | FranchiseIntegrationCreateWithoutFranchiseInput[] | FranchiseIntegrationUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseIntegrationCreateOrConnectWithoutFranchiseInput | FranchiseIntegrationCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseIntegrationCreateManyFranchiseInputEnvelope
    connect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
  }

  export type FranchiseNoteUncheckedCreateNestedManyWithoutFranchiseInput = {
    create?: XOR<FranchiseNoteCreateWithoutFranchiseInput, FranchiseNoteUncheckedCreateWithoutFranchiseInput> | FranchiseNoteCreateWithoutFranchiseInput[] | FranchiseNoteUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseNoteCreateOrConnectWithoutFranchiseInput | FranchiseNoteCreateOrConnectWithoutFranchiseInput[]
    createMany?: FranchiseNoteCreateManyFranchiseInputEnvelope
    connect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
  }

  export type AnalystUpdateOneWithoutUpdatedFranchisesNestedInput = {
    create?: XOR<AnalystCreateWithoutUpdatedFranchisesInput, AnalystUncheckedCreateWithoutUpdatedFranchisesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutUpdatedFranchisesInput
    upsert?: AnalystUpsertWithoutUpdatedFranchisesInput
    disconnect?: AnalystWhereInput | boolean
    delete?: AnalystWhereInput | boolean
    connect?: AnalystWhereUniqueInput
    update?: XOR<XOR<AnalystUpdateToOneWithWhereWithoutUpdatedFranchisesInput, AnalystUpdateWithoutUpdatedFranchisesInput>, AnalystUncheckedUpdateWithoutUpdatedFranchisesInput>
  }

  export type FranchiseResponsibilityUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutFranchiseInput, FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput> | FranchiseResponsibilityCreateWithoutFranchiseInput[] | FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutFranchiseInput | FranchiseResponsibilityCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseResponsibilityUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseResponsibilityUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseResponsibilityCreateManyFranchiseInputEnvelope
    set?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    disconnect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    delete?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    update?: FranchiseResponsibilityUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseResponsibilityUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseResponsibilityUpdateManyWithWhereWithoutFranchiseInput | FranchiseResponsibilityUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseResponsibilityScalarWhereInput | FranchiseResponsibilityScalarWhereInput[]
  }

  export type FranchiseContactUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseContactCreateWithoutFranchiseInput, FranchiseContactUncheckedCreateWithoutFranchiseInput> | FranchiseContactCreateWithoutFranchiseInput[] | FranchiseContactUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseContactCreateOrConnectWithoutFranchiseInput | FranchiseContactCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseContactUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseContactUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseContactCreateManyFranchiseInputEnvelope
    set?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    disconnect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    delete?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    connect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    update?: FranchiseContactUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseContactUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseContactUpdateManyWithWhereWithoutFranchiseInput | FranchiseContactUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseContactScalarWhereInput | FranchiseContactScalarWhereInput[]
  }

  export type BusinessRuleUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<BusinessRuleCreateWithoutFranchiseInput, BusinessRuleUncheckedCreateWithoutFranchiseInput> | BusinessRuleCreateWithoutFranchiseInput[] | BusinessRuleUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutFranchiseInput | BusinessRuleCreateOrConnectWithoutFranchiseInput[]
    upsert?: BusinessRuleUpsertWithWhereUniqueWithoutFranchiseInput | BusinessRuleUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: BusinessRuleCreateManyFranchiseInputEnvelope
    set?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    disconnect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    delete?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    connect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    update?: BusinessRuleUpdateWithWhereUniqueWithoutFranchiseInput | BusinessRuleUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: BusinessRuleUpdateManyWithWhereWithoutFranchiseInput | BusinessRuleUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: BusinessRuleScalarWhereInput | BusinessRuleScalarWhereInput[]
  }

  export type DocumentUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<DocumentCreateWithoutFranchiseInput, DocumentUncheckedCreateWithoutFranchiseInput> | DocumentCreateWithoutFranchiseInput[] | DocumentUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutFranchiseInput | DocumentCreateOrConnectWithoutFranchiseInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutFranchiseInput | DocumentUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: DocumentCreateManyFranchiseInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutFranchiseInput | DocumentUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutFranchiseInput | DocumentUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type FranchiseCustomizationUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseCustomizationCreateWithoutFranchiseInput, FranchiseCustomizationUncheckedCreateWithoutFranchiseInput> | FranchiseCustomizationCreateWithoutFranchiseInput[] | FranchiseCustomizationUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseCustomizationCreateOrConnectWithoutFranchiseInput | FranchiseCustomizationCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseCustomizationUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseCustomizationUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseCustomizationCreateManyFranchiseInputEnvelope
    set?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    disconnect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    delete?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    connect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    update?: FranchiseCustomizationUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseCustomizationUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseCustomizationUpdateManyWithWhereWithoutFranchiseInput | FranchiseCustomizationUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseCustomizationScalarWhereInput | FranchiseCustomizationScalarWhereInput[]
  }

  export type FranchiseIntegrationUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseIntegrationCreateWithoutFranchiseInput, FranchiseIntegrationUncheckedCreateWithoutFranchiseInput> | FranchiseIntegrationCreateWithoutFranchiseInput[] | FranchiseIntegrationUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseIntegrationCreateOrConnectWithoutFranchiseInput | FranchiseIntegrationCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseIntegrationUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseIntegrationUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseIntegrationCreateManyFranchiseInputEnvelope
    set?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    disconnect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    delete?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    connect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    update?: FranchiseIntegrationUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseIntegrationUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseIntegrationUpdateManyWithWhereWithoutFranchiseInput | FranchiseIntegrationUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseIntegrationScalarWhereInput | FranchiseIntegrationScalarWhereInput[]
  }

  export type FranchiseNoteUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseNoteCreateWithoutFranchiseInput, FranchiseNoteUncheckedCreateWithoutFranchiseInput> | FranchiseNoteCreateWithoutFranchiseInput[] | FranchiseNoteUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseNoteCreateOrConnectWithoutFranchiseInput | FranchiseNoteCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseNoteUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseNoteUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseNoteCreateManyFranchiseInputEnvelope
    set?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    disconnect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    delete?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    connect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    update?: FranchiseNoteUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseNoteUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseNoteUpdateManyWithWhereWithoutFranchiseInput | FranchiseNoteUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseNoteScalarWhereInput | FranchiseNoteScalarWhereInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseResponsibilityCreateWithoutFranchiseInput, FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput> | FranchiseResponsibilityCreateWithoutFranchiseInput[] | FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseResponsibilityCreateOrConnectWithoutFranchiseInput | FranchiseResponsibilityCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseResponsibilityUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseResponsibilityUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseResponsibilityCreateManyFranchiseInputEnvelope
    set?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    disconnect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    delete?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    connect?: FranchiseResponsibilityWhereUniqueInput | FranchiseResponsibilityWhereUniqueInput[]
    update?: FranchiseResponsibilityUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseResponsibilityUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseResponsibilityUpdateManyWithWhereWithoutFranchiseInput | FranchiseResponsibilityUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseResponsibilityScalarWhereInput | FranchiseResponsibilityScalarWhereInput[]
  }

  export type FranchiseContactUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseContactCreateWithoutFranchiseInput, FranchiseContactUncheckedCreateWithoutFranchiseInput> | FranchiseContactCreateWithoutFranchiseInput[] | FranchiseContactUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseContactCreateOrConnectWithoutFranchiseInput | FranchiseContactCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseContactUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseContactUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseContactCreateManyFranchiseInputEnvelope
    set?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    disconnect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    delete?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    connect?: FranchiseContactWhereUniqueInput | FranchiseContactWhereUniqueInput[]
    update?: FranchiseContactUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseContactUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseContactUpdateManyWithWhereWithoutFranchiseInput | FranchiseContactUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseContactScalarWhereInput | FranchiseContactScalarWhereInput[]
  }

  export type BusinessRuleUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<BusinessRuleCreateWithoutFranchiseInput, BusinessRuleUncheckedCreateWithoutFranchiseInput> | BusinessRuleCreateWithoutFranchiseInput[] | BusinessRuleUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutFranchiseInput | BusinessRuleCreateOrConnectWithoutFranchiseInput[]
    upsert?: BusinessRuleUpsertWithWhereUniqueWithoutFranchiseInput | BusinessRuleUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: BusinessRuleCreateManyFranchiseInputEnvelope
    set?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    disconnect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    delete?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    connect?: BusinessRuleWhereUniqueInput | BusinessRuleWhereUniqueInput[]
    update?: BusinessRuleUpdateWithWhereUniqueWithoutFranchiseInput | BusinessRuleUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: BusinessRuleUpdateManyWithWhereWithoutFranchiseInput | BusinessRuleUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: BusinessRuleScalarWhereInput | BusinessRuleScalarWhereInput[]
  }

  export type DocumentUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<DocumentCreateWithoutFranchiseInput, DocumentUncheckedCreateWithoutFranchiseInput> | DocumentCreateWithoutFranchiseInput[] | DocumentUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutFranchiseInput | DocumentCreateOrConnectWithoutFranchiseInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutFranchiseInput | DocumentUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: DocumentCreateManyFranchiseInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutFranchiseInput | DocumentUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutFranchiseInput | DocumentUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseCustomizationCreateWithoutFranchiseInput, FranchiseCustomizationUncheckedCreateWithoutFranchiseInput> | FranchiseCustomizationCreateWithoutFranchiseInput[] | FranchiseCustomizationUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseCustomizationCreateOrConnectWithoutFranchiseInput | FranchiseCustomizationCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseCustomizationUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseCustomizationUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseCustomizationCreateManyFranchiseInputEnvelope
    set?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    disconnect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    delete?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    connect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    update?: FranchiseCustomizationUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseCustomizationUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseCustomizationUpdateManyWithWhereWithoutFranchiseInput | FranchiseCustomizationUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseCustomizationScalarWhereInput | FranchiseCustomizationScalarWhereInput[]
  }

  export type FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseIntegrationCreateWithoutFranchiseInput, FranchiseIntegrationUncheckedCreateWithoutFranchiseInput> | FranchiseIntegrationCreateWithoutFranchiseInput[] | FranchiseIntegrationUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseIntegrationCreateOrConnectWithoutFranchiseInput | FranchiseIntegrationCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseIntegrationUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseIntegrationUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseIntegrationCreateManyFranchiseInputEnvelope
    set?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    disconnect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    delete?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    connect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    update?: FranchiseIntegrationUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseIntegrationUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseIntegrationUpdateManyWithWhereWithoutFranchiseInput | FranchiseIntegrationUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseIntegrationScalarWhereInput | FranchiseIntegrationScalarWhereInput[]
  }

  export type FranchiseNoteUncheckedUpdateManyWithoutFranchiseNestedInput = {
    create?: XOR<FranchiseNoteCreateWithoutFranchiseInput, FranchiseNoteUncheckedCreateWithoutFranchiseInput> | FranchiseNoteCreateWithoutFranchiseInput[] | FranchiseNoteUncheckedCreateWithoutFranchiseInput[]
    connectOrCreate?: FranchiseNoteCreateOrConnectWithoutFranchiseInput | FranchiseNoteCreateOrConnectWithoutFranchiseInput[]
    upsert?: FranchiseNoteUpsertWithWhereUniqueWithoutFranchiseInput | FranchiseNoteUpsertWithWhereUniqueWithoutFranchiseInput[]
    createMany?: FranchiseNoteCreateManyFranchiseInputEnvelope
    set?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    disconnect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    delete?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    connect?: FranchiseNoteWhereUniqueInput | FranchiseNoteWhereUniqueInput[]
    update?: FranchiseNoteUpdateWithWhereUniqueWithoutFranchiseInput | FranchiseNoteUpdateWithWhereUniqueWithoutFranchiseInput[]
    updateMany?: FranchiseNoteUpdateManyWithWhereWithoutFranchiseInput | FranchiseNoteUpdateManyWithWhereWithoutFranchiseInput[]
    deleteMany?: FranchiseNoteScalarWhereInput | FranchiseNoteScalarWhereInput[]
  }

  export type FranchiseCreateNestedOneWithoutResponsibilitiesInput = {
    create?: XOR<FranchiseCreateWithoutResponsibilitiesInput, FranchiseUncheckedCreateWithoutResponsibilitiesInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutResponsibilitiesInput
    connect?: FranchiseWhereUniqueInput
  }

  export type AnalystCreateNestedOneWithoutMainResponsibilitiesInput = {
    create?: XOR<AnalystCreateWithoutMainResponsibilitiesInput, AnalystUncheckedCreateWithoutMainResponsibilitiesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutMainResponsibilitiesInput
    connect?: AnalystWhereUniqueInput
  }

  export type AnalystCreateNestedOneWithoutBackupResponsibilitiesInput = {
    create?: XOR<AnalystCreateWithoutBackupResponsibilitiesInput, AnalystUncheckedCreateWithoutBackupResponsibilitiesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutBackupResponsibilitiesInput
    connect?: AnalystWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type FranchiseUpdateOneRequiredWithoutResponsibilitiesNestedInput = {
    create?: XOR<FranchiseCreateWithoutResponsibilitiesInput, FranchiseUncheckedCreateWithoutResponsibilitiesInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutResponsibilitiesInput
    upsert?: FranchiseUpsertWithoutResponsibilitiesInput
    connect?: FranchiseWhereUniqueInput
    update?: XOR<XOR<FranchiseUpdateToOneWithWhereWithoutResponsibilitiesInput, FranchiseUpdateWithoutResponsibilitiesInput>, FranchiseUncheckedUpdateWithoutResponsibilitiesInput>
  }

  export type AnalystUpdateOneRequiredWithoutMainResponsibilitiesNestedInput = {
    create?: XOR<AnalystCreateWithoutMainResponsibilitiesInput, AnalystUncheckedCreateWithoutMainResponsibilitiesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutMainResponsibilitiesInput
    upsert?: AnalystUpsertWithoutMainResponsibilitiesInput
    connect?: AnalystWhereUniqueInput
    update?: XOR<XOR<AnalystUpdateToOneWithWhereWithoutMainResponsibilitiesInput, AnalystUpdateWithoutMainResponsibilitiesInput>, AnalystUncheckedUpdateWithoutMainResponsibilitiesInput>
  }

  export type AnalystUpdateOneWithoutBackupResponsibilitiesNestedInput = {
    create?: XOR<AnalystCreateWithoutBackupResponsibilitiesInput, AnalystUncheckedCreateWithoutBackupResponsibilitiesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutBackupResponsibilitiesInput
    upsert?: AnalystUpsertWithoutBackupResponsibilitiesInput
    disconnect?: AnalystWhereInput | boolean
    delete?: AnalystWhereInput | boolean
    connect?: AnalystWhereUniqueInput
    update?: XOR<XOR<AnalystUpdateToOneWithWhereWithoutBackupResponsibilitiesInput, AnalystUpdateWithoutBackupResponsibilitiesInput>, AnalystUncheckedUpdateWithoutBackupResponsibilitiesInput>
  }

  export type AnalystCreateNestedOneWithoutUpdatedContactsInput = {
    create?: XOR<AnalystCreateWithoutUpdatedContactsInput, AnalystUncheckedCreateWithoutUpdatedContactsInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutUpdatedContactsInput
    connect?: AnalystWhereUniqueInput
  }

  export type FranchiseCreateNestedOneWithoutContactsInput = {
    create?: XOR<FranchiseCreateWithoutContactsInput, FranchiseUncheckedCreateWithoutContactsInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutContactsInput
    connect?: FranchiseWhereUniqueInput
  }

  export type AnalystUpdateOneWithoutUpdatedContactsNestedInput = {
    create?: XOR<AnalystCreateWithoutUpdatedContactsInput, AnalystUncheckedCreateWithoutUpdatedContactsInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutUpdatedContactsInput
    upsert?: AnalystUpsertWithoutUpdatedContactsInput
    disconnect?: AnalystWhereInput | boolean
    delete?: AnalystWhereInput | boolean
    connect?: AnalystWhereUniqueInput
    update?: XOR<XOR<AnalystUpdateToOneWithWhereWithoutUpdatedContactsInput, AnalystUpdateWithoutUpdatedContactsInput>, AnalystUncheckedUpdateWithoutUpdatedContactsInput>
  }

  export type FranchiseUpdateOneRequiredWithoutContactsNestedInput = {
    create?: XOR<FranchiseCreateWithoutContactsInput, FranchiseUncheckedCreateWithoutContactsInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutContactsInput
    upsert?: FranchiseUpsertWithoutContactsInput
    connect?: FranchiseWhereUniqueInput
    update?: XOR<XOR<FranchiseUpdateToOneWithWhereWithoutContactsInput, FranchiseUpdateWithoutContactsInput>, FranchiseUncheckedUpdateWithoutContactsInput>
  }

  export type AnalystCreateNestedOneWithoutUpdatedRulesInput = {
    create?: XOR<AnalystCreateWithoutUpdatedRulesInput, AnalystUncheckedCreateWithoutUpdatedRulesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutUpdatedRulesInput
    connect?: AnalystWhereUniqueInput
  }

  export type FranchiseCreateNestedOneWithoutRulesInput = {
    create?: XOR<FranchiseCreateWithoutRulesInput, FranchiseUncheckedCreateWithoutRulesInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutRulesInput
    connect?: FranchiseWhereUniqueInput
  }

  export type DocumentCreateNestedManyWithoutRuleInput = {
    create?: XOR<DocumentCreateWithoutRuleInput, DocumentUncheckedCreateWithoutRuleInput> | DocumentCreateWithoutRuleInput[] | DocumentUncheckedCreateWithoutRuleInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutRuleInput | DocumentCreateOrConnectWithoutRuleInput[]
    createMany?: DocumentCreateManyRuleInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type DocumentUncheckedCreateNestedManyWithoutRuleInput = {
    create?: XOR<DocumentCreateWithoutRuleInput, DocumentUncheckedCreateWithoutRuleInput> | DocumentCreateWithoutRuleInput[] | DocumentUncheckedCreateWithoutRuleInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutRuleInput | DocumentCreateOrConnectWithoutRuleInput[]
    createMany?: DocumentCreateManyRuleInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type AnalystUpdateOneWithoutUpdatedRulesNestedInput = {
    create?: XOR<AnalystCreateWithoutUpdatedRulesInput, AnalystUncheckedCreateWithoutUpdatedRulesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutUpdatedRulesInput
    upsert?: AnalystUpsertWithoutUpdatedRulesInput
    disconnect?: AnalystWhereInput | boolean
    delete?: AnalystWhereInput | boolean
    connect?: AnalystWhereUniqueInput
    update?: XOR<XOR<AnalystUpdateToOneWithWhereWithoutUpdatedRulesInput, AnalystUpdateWithoutUpdatedRulesInput>, AnalystUncheckedUpdateWithoutUpdatedRulesInput>
  }

  export type FranchiseUpdateOneRequiredWithoutRulesNestedInput = {
    create?: XOR<FranchiseCreateWithoutRulesInput, FranchiseUncheckedCreateWithoutRulesInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutRulesInput
    upsert?: FranchiseUpsertWithoutRulesInput
    connect?: FranchiseWhereUniqueInput
    update?: XOR<XOR<FranchiseUpdateToOneWithWhereWithoutRulesInput, FranchiseUpdateWithoutRulesInput>, FranchiseUncheckedUpdateWithoutRulesInput>
  }

  export type DocumentUpdateManyWithoutRuleNestedInput = {
    create?: XOR<DocumentCreateWithoutRuleInput, DocumentUncheckedCreateWithoutRuleInput> | DocumentCreateWithoutRuleInput[] | DocumentUncheckedCreateWithoutRuleInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutRuleInput | DocumentCreateOrConnectWithoutRuleInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutRuleInput | DocumentUpsertWithWhereUniqueWithoutRuleInput[]
    createMany?: DocumentCreateManyRuleInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutRuleInput | DocumentUpdateWithWhereUniqueWithoutRuleInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutRuleInput | DocumentUpdateManyWithWhereWithoutRuleInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type DocumentUncheckedUpdateManyWithoutRuleNestedInput = {
    create?: XOR<DocumentCreateWithoutRuleInput, DocumentUncheckedCreateWithoutRuleInput> | DocumentCreateWithoutRuleInput[] | DocumentUncheckedCreateWithoutRuleInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutRuleInput | DocumentCreateOrConnectWithoutRuleInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutRuleInput | DocumentUpsertWithWhereUniqueWithoutRuleInput[]
    createMany?: DocumentCreateManyRuleInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutRuleInput | DocumentUpdateWithWhereUniqueWithoutRuleInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutRuleInput | DocumentUpdateManyWithWhereWithoutRuleInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type AnalystCreateNestedOneWithoutUpdatedDocumentsInput = {
    create?: XOR<AnalystCreateWithoutUpdatedDocumentsInput, AnalystUncheckedCreateWithoutUpdatedDocumentsInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutUpdatedDocumentsInput
    connect?: AnalystWhereUniqueInput
  }

  export type FranchiseCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<FranchiseCreateWithoutDocumentsInput, FranchiseUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutDocumentsInput
    connect?: FranchiseWhereUniqueInput
  }

  export type BusinessRuleCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<BusinessRuleCreateWithoutDocumentsInput, BusinessRuleUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutDocumentsInput
    connect?: BusinessRuleWhereUniqueInput
  }

  export type CustomizationCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<CustomizationCreateWithoutDocumentsInput, CustomizationUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: CustomizationCreateOrConnectWithoutDocumentsInput
    connect?: CustomizationWhereUniqueInput
  }

  export type IntegrationCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<IntegrationCreateWithoutDocumentsInput, IntegrationUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: IntegrationCreateOrConnectWithoutDocumentsInput
    connect?: IntegrationWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type AnalystUpdateOneWithoutUpdatedDocumentsNestedInput = {
    create?: XOR<AnalystCreateWithoutUpdatedDocumentsInput, AnalystUncheckedCreateWithoutUpdatedDocumentsInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutUpdatedDocumentsInput
    upsert?: AnalystUpsertWithoutUpdatedDocumentsInput
    disconnect?: AnalystWhereInput | boolean
    delete?: AnalystWhereInput | boolean
    connect?: AnalystWhereUniqueInput
    update?: XOR<XOR<AnalystUpdateToOneWithWhereWithoutUpdatedDocumentsInput, AnalystUpdateWithoutUpdatedDocumentsInput>, AnalystUncheckedUpdateWithoutUpdatedDocumentsInput>
  }

  export type FranchiseUpdateOneRequiredWithoutDocumentsNestedInput = {
    create?: XOR<FranchiseCreateWithoutDocumentsInput, FranchiseUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutDocumentsInput
    upsert?: FranchiseUpsertWithoutDocumentsInput
    connect?: FranchiseWhereUniqueInput
    update?: XOR<XOR<FranchiseUpdateToOneWithWhereWithoutDocumentsInput, FranchiseUpdateWithoutDocumentsInput>, FranchiseUncheckedUpdateWithoutDocumentsInput>
  }

  export type BusinessRuleUpdateOneWithoutDocumentsNestedInput = {
    create?: XOR<BusinessRuleCreateWithoutDocumentsInput, BusinessRuleUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: BusinessRuleCreateOrConnectWithoutDocumentsInput
    upsert?: BusinessRuleUpsertWithoutDocumentsInput
    disconnect?: BusinessRuleWhereInput | boolean
    delete?: BusinessRuleWhereInput | boolean
    connect?: BusinessRuleWhereUniqueInput
    update?: XOR<XOR<BusinessRuleUpdateToOneWithWhereWithoutDocumentsInput, BusinessRuleUpdateWithoutDocumentsInput>, BusinessRuleUncheckedUpdateWithoutDocumentsInput>
  }

  export type CustomizationUpdateOneWithoutDocumentsNestedInput = {
    create?: XOR<CustomizationCreateWithoutDocumentsInput, CustomizationUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: CustomizationCreateOrConnectWithoutDocumentsInput
    upsert?: CustomizationUpsertWithoutDocumentsInput
    disconnect?: CustomizationWhereInput | boolean
    delete?: CustomizationWhereInput | boolean
    connect?: CustomizationWhereUniqueInput
    update?: XOR<XOR<CustomizationUpdateToOneWithWhereWithoutDocumentsInput, CustomizationUpdateWithoutDocumentsInput>, CustomizationUncheckedUpdateWithoutDocumentsInput>
  }

  export type IntegrationUpdateOneWithoutDocumentsNestedInput = {
    create?: XOR<IntegrationCreateWithoutDocumentsInput, IntegrationUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: IntegrationCreateOrConnectWithoutDocumentsInput
    upsert?: IntegrationUpsertWithoutDocumentsInput
    disconnect?: IntegrationWhereInput | boolean
    delete?: IntegrationWhereInput | boolean
    connect?: IntegrationWhereUniqueInput
    update?: XOR<XOR<IntegrationUpdateToOneWithWhereWithoutDocumentsInput, IntegrationUpdateWithoutDocumentsInput>, IntegrationUncheckedUpdateWithoutDocumentsInput>
  }

  export type AnalystCreateNestedOneWithoutCreatedCustomizationsInput = {
    create?: XOR<AnalystCreateWithoutCreatedCustomizationsInput, AnalystUncheckedCreateWithoutCreatedCustomizationsInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutCreatedCustomizationsInput
    connect?: AnalystWhereUniqueInput
  }

  export type FranchiseCustomizationCreateNestedManyWithoutCustomizationInput = {
    create?: XOR<FranchiseCustomizationCreateWithoutCustomizationInput, FranchiseCustomizationUncheckedCreateWithoutCustomizationInput> | FranchiseCustomizationCreateWithoutCustomizationInput[] | FranchiseCustomizationUncheckedCreateWithoutCustomizationInput[]
    connectOrCreate?: FranchiseCustomizationCreateOrConnectWithoutCustomizationInput | FranchiseCustomizationCreateOrConnectWithoutCustomizationInput[]
    createMany?: FranchiseCustomizationCreateManyCustomizationInputEnvelope
    connect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
  }

  export type DocumentCreateNestedManyWithoutCustomizationInput = {
    create?: XOR<DocumentCreateWithoutCustomizationInput, DocumentUncheckedCreateWithoutCustomizationInput> | DocumentCreateWithoutCustomizationInput[] | DocumentUncheckedCreateWithoutCustomizationInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutCustomizationInput | DocumentCreateOrConnectWithoutCustomizationInput[]
    createMany?: DocumentCreateManyCustomizationInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type FranchiseCustomizationUncheckedCreateNestedManyWithoutCustomizationInput = {
    create?: XOR<FranchiseCustomizationCreateWithoutCustomizationInput, FranchiseCustomizationUncheckedCreateWithoutCustomizationInput> | FranchiseCustomizationCreateWithoutCustomizationInput[] | FranchiseCustomizationUncheckedCreateWithoutCustomizationInput[]
    connectOrCreate?: FranchiseCustomizationCreateOrConnectWithoutCustomizationInput | FranchiseCustomizationCreateOrConnectWithoutCustomizationInput[]
    createMany?: FranchiseCustomizationCreateManyCustomizationInputEnvelope
    connect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
  }

  export type DocumentUncheckedCreateNestedManyWithoutCustomizationInput = {
    create?: XOR<DocumentCreateWithoutCustomizationInput, DocumentUncheckedCreateWithoutCustomizationInput> | DocumentCreateWithoutCustomizationInput[] | DocumentUncheckedCreateWithoutCustomizationInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutCustomizationInput | DocumentCreateOrConnectWithoutCustomizationInput[]
    createMany?: DocumentCreateManyCustomizationInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type AnalystUpdateOneRequiredWithoutCreatedCustomizationsNestedInput = {
    create?: XOR<AnalystCreateWithoutCreatedCustomizationsInput, AnalystUncheckedCreateWithoutCreatedCustomizationsInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutCreatedCustomizationsInput
    upsert?: AnalystUpsertWithoutCreatedCustomizationsInput
    connect?: AnalystWhereUniqueInput
    update?: XOR<XOR<AnalystUpdateToOneWithWhereWithoutCreatedCustomizationsInput, AnalystUpdateWithoutCreatedCustomizationsInput>, AnalystUncheckedUpdateWithoutCreatedCustomizationsInput>
  }

  export type FranchiseCustomizationUpdateManyWithoutCustomizationNestedInput = {
    create?: XOR<FranchiseCustomizationCreateWithoutCustomizationInput, FranchiseCustomizationUncheckedCreateWithoutCustomizationInput> | FranchiseCustomizationCreateWithoutCustomizationInput[] | FranchiseCustomizationUncheckedCreateWithoutCustomizationInput[]
    connectOrCreate?: FranchiseCustomizationCreateOrConnectWithoutCustomizationInput | FranchiseCustomizationCreateOrConnectWithoutCustomizationInput[]
    upsert?: FranchiseCustomizationUpsertWithWhereUniqueWithoutCustomizationInput | FranchiseCustomizationUpsertWithWhereUniqueWithoutCustomizationInput[]
    createMany?: FranchiseCustomizationCreateManyCustomizationInputEnvelope
    set?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    disconnect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    delete?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    connect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    update?: FranchiseCustomizationUpdateWithWhereUniqueWithoutCustomizationInput | FranchiseCustomizationUpdateWithWhereUniqueWithoutCustomizationInput[]
    updateMany?: FranchiseCustomizationUpdateManyWithWhereWithoutCustomizationInput | FranchiseCustomizationUpdateManyWithWhereWithoutCustomizationInput[]
    deleteMany?: FranchiseCustomizationScalarWhereInput | FranchiseCustomizationScalarWhereInput[]
  }

  export type DocumentUpdateManyWithoutCustomizationNestedInput = {
    create?: XOR<DocumentCreateWithoutCustomizationInput, DocumentUncheckedCreateWithoutCustomizationInput> | DocumentCreateWithoutCustomizationInput[] | DocumentUncheckedCreateWithoutCustomizationInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutCustomizationInput | DocumentCreateOrConnectWithoutCustomizationInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutCustomizationInput | DocumentUpsertWithWhereUniqueWithoutCustomizationInput[]
    createMany?: DocumentCreateManyCustomizationInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutCustomizationInput | DocumentUpdateWithWhereUniqueWithoutCustomizationInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutCustomizationInput | DocumentUpdateManyWithWhereWithoutCustomizationInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type FranchiseCustomizationUncheckedUpdateManyWithoutCustomizationNestedInput = {
    create?: XOR<FranchiseCustomizationCreateWithoutCustomizationInput, FranchiseCustomizationUncheckedCreateWithoutCustomizationInput> | FranchiseCustomizationCreateWithoutCustomizationInput[] | FranchiseCustomizationUncheckedCreateWithoutCustomizationInput[]
    connectOrCreate?: FranchiseCustomizationCreateOrConnectWithoutCustomizationInput | FranchiseCustomizationCreateOrConnectWithoutCustomizationInput[]
    upsert?: FranchiseCustomizationUpsertWithWhereUniqueWithoutCustomizationInput | FranchiseCustomizationUpsertWithWhereUniqueWithoutCustomizationInput[]
    createMany?: FranchiseCustomizationCreateManyCustomizationInputEnvelope
    set?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    disconnect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    delete?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    connect?: FranchiseCustomizationWhereUniqueInput | FranchiseCustomizationWhereUniqueInput[]
    update?: FranchiseCustomizationUpdateWithWhereUniqueWithoutCustomizationInput | FranchiseCustomizationUpdateWithWhereUniqueWithoutCustomizationInput[]
    updateMany?: FranchiseCustomizationUpdateManyWithWhereWithoutCustomizationInput | FranchiseCustomizationUpdateManyWithWhereWithoutCustomizationInput[]
    deleteMany?: FranchiseCustomizationScalarWhereInput | FranchiseCustomizationScalarWhereInput[]
  }

  export type DocumentUncheckedUpdateManyWithoutCustomizationNestedInput = {
    create?: XOR<DocumentCreateWithoutCustomizationInput, DocumentUncheckedCreateWithoutCustomizationInput> | DocumentCreateWithoutCustomizationInput[] | DocumentUncheckedCreateWithoutCustomizationInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutCustomizationInput | DocumentCreateOrConnectWithoutCustomizationInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutCustomizationInput | DocumentUpsertWithWhereUniqueWithoutCustomizationInput[]
    createMany?: DocumentCreateManyCustomizationInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutCustomizationInput | DocumentUpdateWithWhereUniqueWithoutCustomizationInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutCustomizationInput | DocumentUpdateManyWithWhereWithoutCustomizationInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type FranchiseCreateNestedOneWithoutCustomizationsInput = {
    create?: XOR<FranchiseCreateWithoutCustomizationsInput, FranchiseUncheckedCreateWithoutCustomizationsInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutCustomizationsInput
    connect?: FranchiseWhereUniqueInput
  }

  export type CustomizationCreateNestedOneWithoutFranchisesInput = {
    create?: XOR<CustomizationCreateWithoutFranchisesInput, CustomizationUncheckedCreateWithoutFranchisesInput>
    connectOrCreate?: CustomizationCreateOrConnectWithoutFranchisesInput
    connect?: CustomizationWhereUniqueInput
  }

  export type FranchiseUpdateOneRequiredWithoutCustomizationsNestedInput = {
    create?: XOR<FranchiseCreateWithoutCustomizationsInput, FranchiseUncheckedCreateWithoutCustomizationsInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutCustomizationsInput
    upsert?: FranchiseUpsertWithoutCustomizationsInput
    connect?: FranchiseWhereUniqueInput
    update?: XOR<XOR<FranchiseUpdateToOneWithWhereWithoutCustomizationsInput, FranchiseUpdateWithoutCustomizationsInput>, FranchiseUncheckedUpdateWithoutCustomizationsInput>
  }

  export type CustomizationUpdateOneRequiredWithoutFranchisesNestedInput = {
    create?: XOR<CustomizationCreateWithoutFranchisesInput, CustomizationUncheckedCreateWithoutFranchisesInput>
    connectOrCreate?: CustomizationCreateOrConnectWithoutFranchisesInput
    upsert?: CustomizationUpsertWithoutFranchisesInput
    connect?: CustomizationWhereUniqueInput
    update?: XOR<XOR<CustomizationUpdateToOneWithWhereWithoutFranchisesInput, CustomizationUpdateWithoutFranchisesInput>, CustomizationUncheckedUpdateWithoutFranchisesInput>
  }

  export type AnalystCreateNestedOneWithoutCreatedIntegrationsInput = {
    create?: XOR<AnalystCreateWithoutCreatedIntegrationsInput, AnalystUncheckedCreateWithoutCreatedIntegrationsInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutCreatedIntegrationsInput
    connect?: AnalystWhereUniqueInput
  }

  export type FranchiseIntegrationCreateNestedManyWithoutIntegrationInput = {
    create?: XOR<FranchiseIntegrationCreateWithoutIntegrationInput, FranchiseIntegrationUncheckedCreateWithoutIntegrationInput> | FranchiseIntegrationCreateWithoutIntegrationInput[] | FranchiseIntegrationUncheckedCreateWithoutIntegrationInput[]
    connectOrCreate?: FranchiseIntegrationCreateOrConnectWithoutIntegrationInput | FranchiseIntegrationCreateOrConnectWithoutIntegrationInput[]
    createMany?: FranchiseIntegrationCreateManyIntegrationInputEnvelope
    connect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
  }

  export type DocumentCreateNestedManyWithoutIntegrationInput = {
    create?: XOR<DocumentCreateWithoutIntegrationInput, DocumentUncheckedCreateWithoutIntegrationInput> | DocumentCreateWithoutIntegrationInput[] | DocumentUncheckedCreateWithoutIntegrationInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutIntegrationInput | DocumentCreateOrConnectWithoutIntegrationInput[]
    createMany?: DocumentCreateManyIntegrationInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type FranchiseIntegrationUncheckedCreateNestedManyWithoutIntegrationInput = {
    create?: XOR<FranchiseIntegrationCreateWithoutIntegrationInput, FranchiseIntegrationUncheckedCreateWithoutIntegrationInput> | FranchiseIntegrationCreateWithoutIntegrationInput[] | FranchiseIntegrationUncheckedCreateWithoutIntegrationInput[]
    connectOrCreate?: FranchiseIntegrationCreateOrConnectWithoutIntegrationInput | FranchiseIntegrationCreateOrConnectWithoutIntegrationInput[]
    createMany?: FranchiseIntegrationCreateManyIntegrationInputEnvelope
    connect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
  }

  export type DocumentUncheckedCreateNestedManyWithoutIntegrationInput = {
    create?: XOR<DocumentCreateWithoutIntegrationInput, DocumentUncheckedCreateWithoutIntegrationInput> | DocumentCreateWithoutIntegrationInput[] | DocumentUncheckedCreateWithoutIntegrationInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutIntegrationInput | DocumentCreateOrConnectWithoutIntegrationInput[]
    createMany?: DocumentCreateManyIntegrationInputEnvelope
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
  }

  export type AnalystUpdateOneRequiredWithoutCreatedIntegrationsNestedInput = {
    create?: XOR<AnalystCreateWithoutCreatedIntegrationsInput, AnalystUncheckedCreateWithoutCreatedIntegrationsInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutCreatedIntegrationsInput
    upsert?: AnalystUpsertWithoutCreatedIntegrationsInput
    connect?: AnalystWhereUniqueInput
    update?: XOR<XOR<AnalystUpdateToOneWithWhereWithoutCreatedIntegrationsInput, AnalystUpdateWithoutCreatedIntegrationsInput>, AnalystUncheckedUpdateWithoutCreatedIntegrationsInput>
  }

  export type FranchiseIntegrationUpdateManyWithoutIntegrationNestedInput = {
    create?: XOR<FranchiseIntegrationCreateWithoutIntegrationInput, FranchiseIntegrationUncheckedCreateWithoutIntegrationInput> | FranchiseIntegrationCreateWithoutIntegrationInput[] | FranchiseIntegrationUncheckedCreateWithoutIntegrationInput[]
    connectOrCreate?: FranchiseIntegrationCreateOrConnectWithoutIntegrationInput | FranchiseIntegrationCreateOrConnectWithoutIntegrationInput[]
    upsert?: FranchiseIntegrationUpsertWithWhereUniqueWithoutIntegrationInput | FranchiseIntegrationUpsertWithWhereUniqueWithoutIntegrationInput[]
    createMany?: FranchiseIntegrationCreateManyIntegrationInputEnvelope
    set?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    disconnect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    delete?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    connect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    update?: FranchiseIntegrationUpdateWithWhereUniqueWithoutIntegrationInput | FranchiseIntegrationUpdateWithWhereUniqueWithoutIntegrationInput[]
    updateMany?: FranchiseIntegrationUpdateManyWithWhereWithoutIntegrationInput | FranchiseIntegrationUpdateManyWithWhereWithoutIntegrationInput[]
    deleteMany?: FranchiseIntegrationScalarWhereInput | FranchiseIntegrationScalarWhereInput[]
  }

  export type DocumentUpdateManyWithoutIntegrationNestedInput = {
    create?: XOR<DocumentCreateWithoutIntegrationInput, DocumentUncheckedCreateWithoutIntegrationInput> | DocumentCreateWithoutIntegrationInput[] | DocumentUncheckedCreateWithoutIntegrationInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutIntegrationInput | DocumentCreateOrConnectWithoutIntegrationInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutIntegrationInput | DocumentUpsertWithWhereUniqueWithoutIntegrationInput[]
    createMany?: DocumentCreateManyIntegrationInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutIntegrationInput | DocumentUpdateWithWhereUniqueWithoutIntegrationInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutIntegrationInput | DocumentUpdateManyWithWhereWithoutIntegrationInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type FranchiseIntegrationUncheckedUpdateManyWithoutIntegrationNestedInput = {
    create?: XOR<FranchiseIntegrationCreateWithoutIntegrationInput, FranchiseIntegrationUncheckedCreateWithoutIntegrationInput> | FranchiseIntegrationCreateWithoutIntegrationInput[] | FranchiseIntegrationUncheckedCreateWithoutIntegrationInput[]
    connectOrCreate?: FranchiseIntegrationCreateOrConnectWithoutIntegrationInput | FranchiseIntegrationCreateOrConnectWithoutIntegrationInput[]
    upsert?: FranchiseIntegrationUpsertWithWhereUniqueWithoutIntegrationInput | FranchiseIntegrationUpsertWithWhereUniqueWithoutIntegrationInput[]
    createMany?: FranchiseIntegrationCreateManyIntegrationInputEnvelope
    set?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    disconnect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    delete?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    connect?: FranchiseIntegrationWhereUniqueInput | FranchiseIntegrationWhereUniqueInput[]
    update?: FranchiseIntegrationUpdateWithWhereUniqueWithoutIntegrationInput | FranchiseIntegrationUpdateWithWhereUniqueWithoutIntegrationInput[]
    updateMany?: FranchiseIntegrationUpdateManyWithWhereWithoutIntegrationInput | FranchiseIntegrationUpdateManyWithWhereWithoutIntegrationInput[]
    deleteMany?: FranchiseIntegrationScalarWhereInput | FranchiseIntegrationScalarWhereInput[]
  }

  export type DocumentUncheckedUpdateManyWithoutIntegrationNestedInput = {
    create?: XOR<DocumentCreateWithoutIntegrationInput, DocumentUncheckedCreateWithoutIntegrationInput> | DocumentCreateWithoutIntegrationInput[] | DocumentUncheckedCreateWithoutIntegrationInput[]
    connectOrCreate?: DocumentCreateOrConnectWithoutIntegrationInput | DocumentCreateOrConnectWithoutIntegrationInput[]
    upsert?: DocumentUpsertWithWhereUniqueWithoutIntegrationInput | DocumentUpsertWithWhereUniqueWithoutIntegrationInput[]
    createMany?: DocumentCreateManyIntegrationInputEnvelope
    set?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    disconnect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    delete?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    connect?: DocumentWhereUniqueInput | DocumentWhereUniqueInput[]
    update?: DocumentUpdateWithWhereUniqueWithoutIntegrationInput | DocumentUpdateWithWhereUniqueWithoutIntegrationInput[]
    updateMany?: DocumentUpdateManyWithWhereWithoutIntegrationInput | DocumentUpdateManyWithWhereWithoutIntegrationInput[]
    deleteMany?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
  }

  export type FranchiseCreateNestedOneWithoutIntegrationsInput = {
    create?: XOR<FranchiseCreateWithoutIntegrationsInput, FranchiseUncheckedCreateWithoutIntegrationsInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutIntegrationsInput
    connect?: FranchiseWhereUniqueInput
  }

  export type IntegrationCreateNestedOneWithoutFranchisesInput = {
    create?: XOR<IntegrationCreateWithoutFranchisesInput, IntegrationUncheckedCreateWithoutFranchisesInput>
    connectOrCreate?: IntegrationCreateOrConnectWithoutFranchisesInput
    connect?: IntegrationWhereUniqueInput
  }

  export type FranchiseUpdateOneRequiredWithoutIntegrationsNestedInput = {
    create?: XOR<FranchiseCreateWithoutIntegrationsInput, FranchiseUncheckedCreateWithoutIntegrationsInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutIntegrationsInput
    upsert?: FranchiseUpsertWithoutIntegrationsInput
    connect?: FranchiseWhereUniqueInput
    update?: XOR<XOR<FranchiseUpdateToOneWithWhereWithoutIntegrationsInput, FranchiseUpdateWithoutIntegrationsInput>, FranchiseUncheckedUpdateWithoutIntegrationsInput>
  }

  export type IntegrationUpdateOneRequiredWithoutFranchisesNestedInput = {
    create?: XOR<IntegrationCreateWithoutFranchisesInput, IntegrationUncheckedCreateWithoutFranchisesInput>
    connectOrCreate?: IntegrationCreateOrConnectWithoutFranchisesInput
    upsert?: IntegrationUpsertWithoutFranchisesInput
    connect?: IntegrationWhereUniqueInput
    update?: XOR<XOR<IntegrationUpdateToOneWithWhereWithoutFranchisesInput, IntegrationUpdateWithoutFranchisesInput>, IntegrationUncheckedUpdateWithoutFranchisesInput>
  }

  export type FranchiseCreateNestedOneWithoutNotesInput = {
    create?: XOR<FranchiseCreateWithoutNotesInput, FranchiseUncheckedCreateWithoutNotesInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutNotesInput
    connect?: FranchiseWhereUniqueInput
  }

  export type AnalystCreateNestedOneWithoutAuthoredNotesInput = {
    create?: XOR<AnalystCreateWithoutAuthoredNotesInput, AnalystUncheckedCreateWithoutAuthoredNotesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutAuthoredNotesInput
    connect?: AnalystWhereUniqueInput
  }

  export type FranchiseUpdateOneRequiredWithoutNotesNestedInput = {
    create?: XOR<FranchiseCreateWithoutNotesInput, FranchiseUncheckedCreateWithoutNotesInput>
    connectOrCreate?: FranchiseCreateOrConnectWithoutNotesInput
    upsert?: FranchiseUpsertWithoutNotesInput
    connect?: FranchiseWhereUniqueInput
    update?: XOR<XOR<FranchiseUpdateToOneWithWhereWithoutNotesInput, FranchiseUpdateWithoutNotesInput>, FranchiseUncheckedUpdateWithoutNotesInput>
  }

  export type AnalystUpdateOneRequiredWithoutAuthoredNotesNestedInput = {
    create?: XOR<AnalystCreateWithoutAuthoredNotesInput, AnalystUncheckedCreateWithoutAuthoredNotesInput>
    connectOrCreate?: AnalystCreateOrConnectWithoutAuthoredNotesInput
    upsert?: AnalystUpsertWithoutAuthoredNotesInput
    connect?: AnalystWhereUniqueInput
    update?: XOR<XOR<AnalystUpdateToOneWithWhereWithoutAuthoredNotesInput, AnalystUpdateWithoutAuthoredNotesInput>, AnalystUncheckedUpdateWithoutAuthoredNotesInput>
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

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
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
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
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

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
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

  export type FranchiseResponsibilityCreateWithoutMainAnalystInput = {
    id?: string
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutResponsibilitiesInput
    backupAnalyst?: AnalystCreateNestedOneWithoutBackupResponsibilitiesInput
  }

  export type FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput = {
    id?: string
    franchiseId: string
    backupAnalystId?: string | null
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
  }

  export type FranchiseResponsibilityCreateOrConnectWithoutMainAnalystInput = {
    where: FranchiseResponsibilityWhereUniqueInput
    create: XOR<FranchiseResponsibilityCreateWithoutMainAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput>
  }

  export type FranchiseResponsibilityCreateManyMainAnalystInputEnvelope = {
    data: FranchiseResponsibilityCreateManyMainAnalystInput | FranchiseResponsibilityCreateManyMainAnalystInput[]
    skipDuplicates?: boolean
  }

  export type FranchiseResponsibilityCreateWithoutBackupAnalystInput = {
    id?: string
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutResponsibilitiesInput
    mainAnalyst: AnalystCreateNestedOneWithoutMainResponsibilitiesInput
  }

  export type FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput = {
    id?: string
    franchiseId: string
    mainAnalystId: string
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
  }

  export type FranchiseResponsibilityCreateOrConnectWithoutBackupAnalystInput = {
    where: FranchiseResponsibilityWhereUniqueInput
    create: XOR<FranchiseResponsibilityCreateWithoutBackupAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput>
  }

  export type FranchiseResponsibilityCreateManyBackupAnalystInputEnvelope = {
    data: FranchiseResponsibilityCreateManyBackupAnalystInput | FranchiseResponsibilityCreateManyBackupAnalystInput[]
    skipDuplicates?: boolean
  }

  export type FranchiseNoteCreateWithoutAuthorInput = {
    id?: string
    content: string
    createdAt?: Date | string
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutNotesInput
  }

  export type FranchiseNoteUncheckedCreateWithoutAuthorInput = {
    id?: string
    franchiseId: string
    content: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FranchiseNoteCreateOrConnectWithoutAuthorInput = {
    where: FranchiseNoteWhereUniqueInput
    create: XOR<FranchiseNoteCreateWithoutAuthorInput, FranchiseNoteUncheckedCreateWithoutAuthorInput>
  }

  export type FranchiseNoteCreateManyAuthorInputEnvelope = {
    data: FranchiseNoteCreateManyAuthorInput | FranchiseNoteCreateManyAuthorInput[]
    skipDuplicates?: boolean
  }

  export type FranchiseCreateWithoutLastUpdatedByInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    responsibilities?: FranchiseResponsibilityCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleCreateNestedManyWithoutFranchiseInput
    documents?: DocumentCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUncheckedCreateWithoutLastUpdatedByInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    responsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactUncheckedCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleUncheckedCreateNestedManyWithoutFranchiseInput
    documents?: DocumentUncheckedCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationUncheckedCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationUncheckedCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseCreateOrConnectWithoutLastUpdatedByInput = {
    where: FranchiseWhereUniqueInput
    create: XOR<FranchiseCreateWithoutLastUpdatedByInput, FranchiseUncheckedCreateWithoutLastUpdatedByInput>
  }

  export type FranchiseCreateManyLastUpdatedByInputEnvelope = {
    data: FranchiseCreateManyLastUpdatedByInput | FranchiseCreateManyLastUpdatedByInput[]
    skipDuplicates?: boolean
  }

  export type FranchiseContactCreateWithoutLastUpdatedByInput = {
    id?: string
    name: string
    email?: string | null
    phone?: string | null
    isMainContact?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutContactsInput
  }

  export type FranchiseContactUncheckedCreateWithoutLastUpdatedByInput = {
    id?: string
    franchiseId: string
    name: string
    email?: string | null
    phone?: string | null
    isMainContact?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FranchiseContactCreateOrConnectWithoutLastUpdatedByInput = {
    where: FranchiseContactWhereUniqueInput
    create: XOR<FranchiseContactCreateWithoutLastUpdatedByInput, FranchiseContactUncheckedCreateWithoutLastUpdatedByInput>
  }

  export type FranchiseContactCreateManyLastUpdatedByInputEnvelope = {
    data: FranchiseContactCreateManyLastUpdatedByInput | FranchiseContactCreateManyLastUpdatedByInput[]
    skipDuplicates?: boolean
  }

  export type BusinessRuleCreateWithoutLastUpdatedByInput = {
    id?: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutRulesInput
    documents?: DocumentCreateNestedManyWithoutRuleInput
  }

  export type BusinessRuleUncheckedCreateWithoutLastUpdatedByInput = {
    id?: string
    franchiseId: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    documents?: DocumentUncheckedCreateNestedManyWithoutRuleInput
  }

  export type BusinessRuleCreateOrConnectWithoutLastUpdatedByInput = {
    where: BusinessRuleWhereUniqueInput
    create: XOR<BusinessRuleCreateWithoutLastUpdatedByInput, BusinessRuleUncheckedCreateWithoutLastUpdatedByInput>
  }

  export type BusinessRuleCreateManyLastUpdatedByInputEnvelope = {
    data: BusinessRuleCreateManyLastUpdatedByInput | BusinessRuleCreateManyLastUpdatedByInput[]
    skipDuplicates?: boolean
  }

  export type DocumentCreateWithoutLastUpdatedByInput = {
    id?: string
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutDocumentsInput
    rule?: BusinessRuleCreateNestedOneWithoutDocumentsInput
    customization?: CustomizationCreateNestedOneWithoutDocumentsInput
    integration?: IntegrationCreateNestedOneWithoutDocumentsInput
  }

  export type DocumentUncheckedCreateWithoutLastUpdatedByInput = {
    id?: string
    franchiseId: string
    ruleId?: string | null
    customizationId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
  }

  export type DocumentCreateOrConnectWithoutLastUpdatedByInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutLastUpdatedByInput, DocumentUncheckedCreateWithoutLastUpdatedByInput>
  }

  export type DocumentCreateManyLastUpdatedByInputEnvelope = {
    data: DocumentCreateManyLastUpdatedByInput | DocumentCreateManyLastUpdatedByInput[]
    skipDuplicates?: boolean
  }

  export type CustomizationCreateWithoutAuthorInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    franchises?: FranchiseCustomizationCreateNestedManyWithoutCustomizationInput
    documents?: DocumentCreateNestedManyWithoutCustomizationInput
  }

  export type CustomizationUncheckedCreateWithoutAuthorInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    franchises?: FranchiseCustomizationUncheckedCreateNestedManyWithoutCustomizationInput
    documents?: DocumentUncheckedCreateNestedManyWithoutCustomizationInput
  }

  export type CustomizationCreateOrConnectWithoutAuthorInput = {
    where: CustomizationWhereUniqueInput
    create: XOR<CustomizationCreateWithoutAuthorInput, CustomizationUncheckedCreateWithoutAuthorInput>
  }

  export type CustomizationCreateManyAuthorInputEnvelope = {
    data: CustomizationCreateManyAuthorInput | CustomizationCreateManyAuthorInput[]
    skipDuplicates?: boolean
  }

  export type IntegrationCreateWithoutAuthorInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    franchises?: FranchiseIntegrationCreateNestedManyWithoutIntegrationInput
    documents?: DocumentCreateNestedManyWithoutIntegrationInput
  }

  export type IntegrationUncheckedCreateWithoutAuthorInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    franchises?: FranchiseIntegrationUncheckedCreateNestedManyWithoutIntegrationInput
    documents?: DocumentUncheckedCreateNestedManyWithoutIntegrationInput
  }

  export type IntegrationCreateOrConnectWithoutAuthorInput = {
    where: IntegrationWhereUniqueInput
    create: XOR<IntegrationCreateWithoutAuthorInput, IntegrationUncheckedCreateWithoutAuthorInput>
  }

  export type IntegrationCreateManyAuthorInputEnvelope = {
    data: IntegrationCreateManyAuthorInput | IntegrationCreateManyAuthorInput[]
    skipDuplicates?: boolean
  }

  export type FranchiseResponsibilityUpsertWithWhereUniqueWithoutMainAnalystInput = {
    where: FranchiseResponsibilityWhereUniqueInput
    update: XOR<FranchiseResponsibilityUpdateWithoutMainAnalystInput, FranchiseResponsibilityUncheckedUpdateWithoutMainAnalystInput>
    create: XOR<FranchiseResponsibilityCreateWithoutMainAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutMainAnalystInput>
  }

  export type FranchiseResponsibilityUpdateWithWhereUniqueWithoutMainAnalystInput = {
    where: FranchiseResponsibilityWhereUniqueInput
    data: XOR<FranchiseResponsibilityUpdateWithoutMainAnalystInput, FranchiseResponsibilityUncheckedUpdateWithoutMainAnalystInput>
  }

  export type FranchiseResponsibilityUpdateManyWithWhereWithoutMainAnalystInput = {
    where: FranchiseResponsibilityScalarWhereInput
    data: XOR<FranchiseResponsibilityUpdateManyMutationInput, FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystInput>
  }

  export type FranchiseResponsibilityScalarWhereInput = {
    AND?: FranchiseResponsibilityScalarWhereInput | FranchiseResponsibilityScalarWhereInput[]
    OR?: FranchiseResponsibilityScalarWhereInput[]
    NOT?: FranchiseResponsibilityScalarWhereInput | FranchiseResponsibilityScalarWhereInput[]
    id?: StringFilter<"FranchiseResponsibility"> | string
    franchiseId?: StringFilter<"FranchiseResponsibility"> | string
    mainAnalystId?: StringFilter<"FranchiseResponsibility"> | string
    backupAnalystId?: StringNullableFilter<"FranchiseResponsibility"> | string | null
    startDate?: DateTimeFilter<"FranchiseResponsibility"> | Date | string
    endDate?: DateTimeNullableFilter<"FranchiseResponsibility"> | Date | string | null
    active?: BoolFilter<"FranchiseResponsibility"> | boolean
    updatedAt?: DateTimeFilter<"FranchiseResponsibility"> | Date | string
  }

  export type FranchiseResponsibilityUpsertWithWhereUniqueWithoutBackupAnalystInput = {
    where: FranchiseResponsibilityWhereUniqueInput
    update: XOR<FranchiseResponsibilityUpdateWithoutBackupAnalystInput, FranchiseResponsibilityUncheckedUpdateWithoutBackupAnalystInput>
    create: XOR<FranchiseResponsibilityCreateWithoutBackupAnalystInput, FranchiseResponsibilityUncheckedCreateWithoutBackupAnalystInput>
  }

  export type FranchiseResponsibilityUpdateWithWhereUniqueWithoutBackupAnalystInput = {
    where: FranchiseResponsibilityWhereUniqueInput
    data: XOR<FranchiseResponsibilityUpdateWithoutBackupAnalystInput, FranchiseResponsibilityUncheckedUpdateWithoutBackupAnalystInput>
  }

  export type FranchiseResponsibilityUpdateManyWithWhereWithoutBackupAnalystInput = {
    where: FranchiseResponsibilityScalarWhereInput
    data: XOR<FranchiseResponsibilityUpdateManyMutationInput, FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystInput>
  }

  export type FranchiseNoteUpsertWithWhereUniqueWithoutAuthorInput = {
    where: FranchiseNoteWhereUniqueInput
    update: XOR<FranchiseNoteUpdateWithoutAuthorInput, FranchiseNoteUncheckedUpdateWithoutAuthorInput>
    create: XOR<FranchiseNoteCreateWithoutAuthorInput, FranchiseNoteUncheckedCreateWithoutAuthorInput>
  }

  export type FranchiseNoteUpdateWithWhereUniqueWithoutAuthorInput = {
    where: FranchiseNoteWhereUniqueInput
    data: XOR<FranchiseNoteUpdateWithoutAuthorInput, FranchiseNoteUncheckedUpdateWithoutAuthorInput>
  }

  export type FranchiseNoteUpdateManyWithWhereWithoutAuthorInput = {
    where: FranchiseNoteScalarWhereInput
    data: XOR<FranchiseNoteUpdateManyMutationInput, FranchiseNoteUncheckedUpdateManyWithoutAuthorInput>
  }

  export type FranchiseNoteScalarWhereInput = {
    AND?: FranchiseNoteScalarWhereInput | FranchiseNoteScalarWhereInput[]
    OR?: FranchiseNoteScalarWhereInput[]
    NOT?: FranchiseNoteScalarWhereInput | FranchiseNoteScalarWhereInput[]
    id?: StringFilter<"FranchiseNote"> | string
    franchiseId?: StringFilter<"FranchiseNote"> | string
    authorId?: StringFilter<"FranchiseNote"> | string
    content?: StringFilter<"FranchiseNote"> | string
    createdAt?: DateTimeFilter<"FranchiseNote"> | Date | string
    updatedAt?: DateTimeFilter<"FranchiseNote"> | Date | string
  }

  export type FranchiseUpsertWithWhereUniqueWithoutLastUpdatedByInput = {
    where: FranchiseWhereUniqueInput
    update: XOR<FranchiseUpdateWithoutLastUpdatedByInput, FranchiseUncheckedUpdateWithoutLastUpdatedByInput>
    create: XOR<FranchiseCreateWithoutLastUpdatedByInput, FranchiseUncheckedCreateWithoutLastUpdatedByInput>
  }

  export type FranchiseUpdateWithWhereUniqueWithoutLastUpdatedByInput = {
    where: FranchiseWhereUniqueInput
    data: XOR<FranchiseUpdateWithoutLastUpdatedByInput, FranchiseUncheckedUpdateWithoutLastUpdatedByInput>
  }

  export type FranchiseUpdateManyWithWhereWithoutLastUpdatedByInput = {
    where: FranchiseScalarWhereInput
    data: XOR<FranchiseUpdateManyMutationInput, FranchiseUncheckedUpdateManyWithoutLastUpdatedByInput>
  }

  export type FranchiseScalarWhereInput = {
    AND?: FranchiseScalarWhereInput | FranchiseScalarWhereInput[]
    OR?: FranchiseScalarWhereInput[]
    NOT?: FranchiseScalarWhereInput | FranchiseScalarWhereInput[]
    id?: StringFilter<"Franchise"> | string
    name?: StringFilter<"Franchise"> | string
    specialService?: BoolFilter<"Franchise"> | boolean
    active?: BoolFilter<"Franchise"> | boolean
    createdAt?: DateTimeFilter<"Franchise"> | Date | string
    updatedAt?: DateTimeFilter<"Franchise"> | Date | string
    updatedById?: StringNullableFilter<"Franchise"> | string | null
  }

  export type FranchiseContactUpsertWithWhereUniqueWithoutLastUpdatedByInput = {
    where: FranchiseContactWhereUniqueInput
    update: XOR<FranchiseContactUpdateWithoutLastUpdatedByInput, FranchiseContactUncheckedUpdateWithoutLastUpdatedByInput>
    create: XOR<FranchiseContactCreateWithoutLastUpdatedByInput, FranchiseContactUncheckedCreateWithoutLastUpdatedByInput>
  }

  export type FranchiseContactUpdateWithWhereUniqueWithoutLastUpdatedByInput = {
    where: FranchiseContactWhereUniqueInput
    data: XOR<FranchiseContactUpdateWithoutLastUpdatedByInput, FranchiseContactUncheckedUpdateWithoutLastUpdatedByInput>
  }

  export type FranchiseContactUpdateManyWithWhereWithoutLastUpdatedByInput = {
    where: FranchiseContactScalarWhereInput
    data: XOR<FranchiseContactUpdateManyMutationInput, FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByInput>
  }

  export type FranchiseContactScalarWhereInput = {
    AND?: FranchiseContactScalarWhereInput | FranchiseContactScalarWhereInput[]
    OR?: FranchiseContactScalarWhereInput[]
    NOT?: FranchiseContactScalarWhereInput | FranchiseContactScalarWhereInput[]
    id?: StringFilter<"FranchiseContact"> | string
    franchiseId?: StringFilter<"FranchiseContact"> | string
    name?: StringFilter<"FranchiseContact"> | string
    email?: StringNullableFilter<"FranchiseContact"> | string | null
    phone?: StringNullableFilter<"FranchiseContact"> | string | null
    isMainContact?: BoolFilter<"FranchiseContact"> | boolean
    active?: BoolFilter<"FranchiseContact"> | boolean
    createdAt?: DateTimeFilter<"FranchiseContact"> | Date | string
    updatedAt?: DateTimeFilter<"FranchiseContact"> | Date | string
    updatedById?: StringNullableFilter<"FranchiseContact"> | string | null
  }

  export type BusinessRuleUpsertWithWhereUniqueWithoutLastUpdatedByInput = {
    where: BusinessRuleWhereUniqueInput
    update: XOR<BusinessRuleUpdateWithoutLastUpdatedByInput, BusinessRuleUncheckedUpdateWithoutLastUpdatedByInput>
    create: XOR<BusinessRuleCreateWithoutLastUpdatedByInput, BusinessRuleUncheckedCreateWithoutLastUpdatedByInput>
  }

  export type BusinessRuleUpdateWithWhereUniqueWithoutLastUpdatedByInput = {
    where: BusinessRuleWhereUniqueInput
    data: XOR<BusinessRuleUpdateWithoutLastUpdatedByInput, BusinessRuleUncheckedUpdateWithoutLastUpdatedByInput>
  }

  export type BusinessRuleUpdateManyWithWhereWithoutLastUpdatedByInput = {
    where: BusinessRuleScalarWhereInput
    data: XOR<BusinessRuleUpdateManyMutationInput, BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByInput>
  }

  export type BusinessRuleScalarWhereInput = {
    AND?: BusinessRuleScalarWhereInput | BusinessRuleScalarWhereInput[]
    OR?: BusinessRuleScalarWhereInput[]
    NOT?: BusinessRuleScalarWhereInput | BusinessRuleScalarWhereInput[]
    id?: StringFilter<"BusinessRule"> | string
    franchiseId?: StringFilter<"BusinessRule"> | string
    title?: StringFilter<"BusinessRule"> | string
    category?: StringNullableFilter<"BusinessRule"> | string | null
    content?: StringNullableFilter<"BusinessRule"> | string | null
    createdAt?: DateTimeFilter<"BusinessRule"> | Date | string
    updatedAt?: DateTimeFilter<"BusinessRule"> | Date | string
    updatedById?: StringNullableFilter<"BusinessRule"> | string | null
  }

  export type DocumentUpsertWithWhereUniqueWithoutLastUpdatedByInput = {
    where: DocumentWhereUniqueInput
    update: XOR<DocumentUpdateWithoutLastUpdatedByInput, DocumentUncheckedUpdateWithoutLastUpdatedByInput>
    create: XOR<DocumentCreateWithoutLastUpdatedByInput, DocumentUncheckedCreateWithoutLastUpdatedByInput>
  }

  export type DocumentUpdateWithWhereUniqueWithoutLastUpdatedByInput = {
    where: DocumentWhereUniqueInput
    data: XOR<DocumentUpdateWithoutLastUpdatedByInput, DocumentUncheckedUpdateWithoutLastUpdatedByInput>
  }

  export type DocumentUpdateManyWithWhereWithoutLastUpdatedByInput = {
    where: DocumentScalarWhereInput
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyWithoutLastUpdatedByInput>
  }

  export type DocumentScalarWhereInput = {
    AND?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
    OR?: DocumentScalarWhereInput[]
    NOT?: DocumentScalarWhereInput | DocumentScalarWhereInput[]
    id?: StringFilter<"Document"> | string
    franchiseId?: StringFilter<"Document"> | string
    ruleId?: StringNullableFilter<"Document"> | string | null
    customizationId?: StringNullableFilter<"Document"> | string | null
    integrationId?: StringNullableFilter<"Document"> | string | null
    filePath?: StringFilter<"Document"> | string
    version?: IntFilter<"Document"> | number
    uploadedAt?: DateTimeFilter<"Document"> | Date | string
    updatedAt?: DateTimeFilter<"Document"> | Date | string
    updatedById?: StringNullableFilter<"Document"> | string | null
  }

  export type CustomizationUpsertWithWhereUniqueWithoutAuthorInput = {
    where: CustomizationWhereUniqueInput
    update: XOR<CustomizationUpdateWithoutAuthorInput, CustomizationUncheckedUpdateWithoutAuthorInput>
    create: XOR<CustomizationCreateWithoutAuthorInput, CustomizationUncheckedCreateWithoutAuthorInput>
  }

  export type CustomizationUpdateWithWhereUniqueWithoutAuthorInput = {
    where: CustomizationWhereUniqueInput
    data: XOR<CustomizationUpdateWithoutAuthorInput, CustomizationUncheckedUpdateWithoutAuthorInput>
  }

  export type CustomizationUpdateManyWithWhereWithoutAuthorInput = {
    where: CustomizationScalarWhereInput
    data: XOR<CustomizationUpdateManyMutationInput, CustomizationUncheckedUpdateManyWithoutAuthorInput>
  }

  export type CustomizationScalarWhereInput = {
    AND?: CustomizationScalarWhereInput | CustomizationScalarWhereInput[]
    OR?: CustomizationScalarWhereInput[]
    NOT?: CustomizationScalarWhereInput | CustomizationScalarWhereInput[]
    id?: StringFilter<"Customization"> | string
    name?: StringFilter<"Customization"> | string
    description?: StringNullableFilter<"Customization"> | string | null
    active?: BoolFilter<"Customization"> | boolean
    createdAt?: DateTimeFilter<"Customization"> | Date | string
    updatedAt?: DateTimeFilter<"Customization"> | Date | string
    authorId?: StringFilter<"Customization"> | string
  }

  export type IntegrationUpsertWithWhereUniqueWithoutAuthorInput = {
    where: IntegrationWhereUniqueInput
    update: XOR<IntegrationUpdateWithoutAuthorInput, IntegrationUncheckedUpdateWithoutAuthorInput>
    create: XOR<IntegrationCreateWithoutAuthorInput, IntegrationUncheckedCreateWithoutAuthorInput>
  }

  export type IntegrationUpdateWithWhereUniqueWithoutAuthorInput = {
    where: IntegrationWhereUniqueInput
    data: XOR<IntegrationUpdateWithoutAuthorInput, IntegrationUncheckedUpdateWithoutAuthorInput>
  }

  export type IntegrationUpdateManyWithWhereWithoutAuthorInput = {
    where: IntegrationScalarWhereInput
    data: XOR<IntegrationUpdateManyMutationInput, IntegrationUncheckedUpdateManyWithoutAuthorInput>
  }

  export type IntegrationScalarWhereInput = {
    AND?: IntegrationScalarWhereInput | IntegrationScalarWhereInput[]
    OR?: IntegrationScalarWhereInput[]
    NOT?: IntegrationScalarWhereInput | IntegrationScalarWhereInput[]
    id?: StringFilter<"Integration"> | string
    name?: StringFilter<"Integration"> | string
    description?: StringNullableFilter<"Integration"> | string | null
    createdAt?: DateTimeFilter<"Integration"> | Date | string
    updatedAt?: DateTimeFilter<"Integration"> | Date | string
    authorId?: StringFilter<"Integration"> | string
  }

  export type AnalystCreateWithoutUpdatedFranchisesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteCreateNestedManyWithoutAuthorInput
    updatedContacts?: FranchiseContactCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateWithoutUpdatedFranchisesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput
    updatedContacts?: FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationUncheckedCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystCreateOrConnectWithoutUpdatedFranchisesInput = {
    where: AnalystWhereUniqueInput
    create: XOR<AnalystCreateWithoutUpdatedFranchisesInput, AnalystUncheckedCreateWithoutUpdatedFranchisesInput>
  }

  export type FranchiseResponsibilityCreateWithoutFranchiseInput = {
    id?: string
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
    mainAnalyst: AnalystCreateNestedOneWithoutMainResponsibilitiesInput
    backupAnalyst?: AnalystCreateNestedOneWithoutBackupResponsibilitiesInput
  }

  export type FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput = {
    id?: string
    mainAnalystId: string
    backupAnalystId?: string | null
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
  }

  export type FranchiseResponsibilityCreateOrConnectWithoutFranchiseInput = {
    where: FranchiseResponsibilityWhereUniqueInput
    create: XOR<FranchiseResponsibilityCreateWithoutFranchiseInput, FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseResponsibilityCreateManyFranchiseInputEnvelope = {
    data: FranchiseResponsibilityCreateManyFranchiseInput | FranchiseResponsibilityCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type FranchiseContactCreateWithoutFranchiseInput = {
    id?: string
    name: string
    email?: string | null
    phone?: string | null
    isMainContact?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedContactsInput
  }

  export type FranchiseContactUncheckedCreateWithoutFranchiseInput = {
    id?: string
    name: string
    email?: string | null
    phone?: string | null
    isMainContact?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type FranchiseContactCreateOrConnectWithoutFranchiseInput = {
    where: FranchiseContactWhereUniqueInput
    create: XOR<FranchiseContactCreateWithoutFranchiseInput, FranchiseContactUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseContactCreateManyFranchiseInputEnvelope = {
    data: FranchiseContactCreateManyFranchiseInput | FranchiseContactCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type BusinessRuleCreateWithoutFranchiseInput = {
    id?: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedRulesInput
    documents?: DocumentCreateNestedManyWithoutRuleInput
  }

  export type BusinessRuleUncheckedCreateWithoutFranchiseInput = {
    id?: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    documents?: DocumentUncheckedCreateNestedManyWithoutRuleInput
  }

  export type BusinessRuleCreateOrConnectWithoutFranchiseInput = {
    where: BusinessRuleWhereUniqueInput
    create: XOR<BusinessRuleCreateWithoutFranchiseInput, BusinessRuleUncheckedCreateWithoutFranchiseInput>
  }

  export type BusinessRuleCreateManyFranchiseInputEnvelope = {
    data: BusinessRuleCreateManyFranchiseInput | BusinessRuleCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type DocumentCreateWithoutFranchiseInput = {
    id?: string
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedDocumentsInput
    rule?: BusinessRuleCreateNestedOneWithoutDocumentsInput
    customization?: CustomizationCreateNestedOneWithoutDocumentsInput
    integration?: IntegrationCreateNestedOneWithoutDocumentsInput
  }

  export type DocumentUncheckedCreateWithoutFranchiseInput = {
    id?: string
    ruleId?: string | null
    customizationId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type DocumentCreateOrConnectWithoutFranchiseInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutFranchiseInput, DocumentUncheckedCreateWithoutFranchiseInput>
  }

  export type DocumentCreateManyFranchiseInputEnvelope = {
    data: DocumentCreateManyFranchiseInput | DocumentCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type FranchiseCustomizationCreateWithoutFranchiseInput = {
    id?: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
    customization: CustomizationCreateNestedOneWithoutFranchisesInput
  }

  export type FranchiseCustomizationUncheckedCreateWithoutFranchiseInput = {
    id?: string
    customizationId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseCustomizationCreateOrConnectWithoutFranchiseInput = {
    where: FranchiseCustomizationWhereUniqueInput
    create: XOR<FranchiseCustomizationCreateWithoutFranchiseInput, FranchiseCustomizationUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseCustomizationCreateManyFranchiseInputEnvelope = {
    data: FranchiseCustomizationCreateManyFranchiseInput | FranchiseCustomizationCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type FranchiseIntegrationCreateWithoutFranchiseInput = {
    id?: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
    integration: IntegrationCreateNestedOneWithoutFranchisesInput
  }

  export type FranchiseIntegrationUncheckedCreateWithoutFranchiseInput = {
    id?: string
    integrationId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseIntegrationCreateOrConnectWithoutFranchiseInput = {
    where: FranchiseIntegrationWhereUniqueInput
    create: XOR<FranchiseIntegrationCreateWithoutFranchiseInput, FranchiseIntegrationUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseIntegrationCreateManyFranchiseInputEnvelope = {
    data: FranchiseIntegrationCreateManyFranchiseInput | FranchiseIntegrationCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type FranchiseNoteCreateWithoutFranchiseInput = {
    id?: string
    content: string
    createdAt?: Date | string
    updatedAt?: Date | string
    author: AnalystCreateNestedOneWithoutAuthoredNotesInput
  }

  export type FranchiseNoteUncheckedCreateWithoutFranchiseInput = {
    id?: string
    authorId: string
    content: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FranchiseNoteCreateOrConnectWithoutFranchiseInput = {
    where: FranchiseNoteWhereUniqueInput
    create: XOR<FranchiseNoteCreateWithoutFranchiseInput, FranchiseNoteUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseNoteCreateManyFranchiseInputEnvelope = {
    data: FranchiseNoteCreateManyFranchiseInput | FranchiseNoteCreateManyFranchiseInput[]
    skipDuplicates?: boolean
  }

  export type AnalystUpsertWithoutUpdatedFranchisesInput = {
    update: XOR<AnalystUpdateWithoutUpdatedFranchisesInput, AnalystUncheckedUpdateWithoutUpdatedFranchisesInput>
    create: XOR<AnalystCreateWithoutUpdatedFranchisesInput, AnalystUncheckedCreateWithoutUpdatedFranchisesInput>
    where?: AnalystWhereInput
  }

  export type AnalystUpdateToOneWithWhereWithoutUpdatedFranchisesInput = {
    where?: AnalystWhereInput
    data: XOR<AnalystUpdateWithoutUpdatedFranchisesInput, AnalystUncheckedUpdateWithoutUpdatedFranchisesInput>
  }

  export type AnalystUpdateWithoutUpdatedFranchisesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUpdateManyWithoutAuthorNestedInput
    updatedContacts?: FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateWithoutUpdatedFranchisesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput
    updatedContacts?: FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUncheckedUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type FranchiseResponsibilityUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseResponsibilityWhereUniqueInput
    update: XOR<FranchiseResponsibilityUpdateWithoutFranchiseInput, FranchiseResponsibilityUncheckedUpdateWithoutFranchiseInput>
    create: XOR<FranchiseResponsibilityCreateWithoutFranchiseInput, FranchiseResponsibilityUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseResponsibilityUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseResponsibilityWhereUniqueInput
    data: XOR<FranchiseResponsibilityUpdateWithoutFranchiseInput, FranchiseResponsibilityUncheckedUpdateWithoutFranchiseInput>
  }

  export type FranchiseResponsibilityUpdateManyWithWhereWithoutFranchiseInput = {
    where: FranchiseResponsibilityScalarWhereInput
    data: XOR<FranchiseResponsibilityUpdateManyMutationInput, FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type FranchiseContactUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseContactWhereUniqueInput
    update: XOR<FranchiseContactUpdateWithoutFranchiseInput, FranchiseContactUncheckedUpdateWithoutFranchiseInput>
    create: XOR<FranchiseContactCreateWithoutFranchiseInput, FranchiseContactUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseContactUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseContactWhereUniqueInput
    data: XOR<FranchiseContactUpdateWithoutFranchiseInput, FranchiseContactUncheckedUpdateWithoutFranchiseInput>
  }

  export type FranchiseContactUpdateManyWithWhereWithoutFranchiseInput = {
    where: FranchiseContactScalarWhereInput
    data: XOR<FranchiseContactUpdateManyMutationInput, FranchiseContactUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type BusinessRuleUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: BusinessRuleWhereUniqueInput
    update: XOR<BusinessRuleUpdateWithoutFranchiseInput, BusinessRuleUncheckedUpdateWithoutFranchiseInput>
    create: XOR<BusinessRuleCreateWithoutFranchiseInput, BusinessRuleUncheckedCreateWithoutFranchiseInput>
  }

  export type BusinessRuleUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: BusinessRuleWhereUniqueInput
    data: XOR<BusinessRuleUpdateWithoutFranchiseInput, BusinessRuleUncheckedUpdateWithoutFranchiseInput>
  }

  export type BusinessRuleUpdateManyWithWhereWithoutFranchiseInput = {
    where: BusinessRuleScalarWhereInput
    data: XOR<BusinessRuleUpdateManyMutationInput, BusinessRuleUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type DocumentUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: DocumentWhereUniqueInput
    update: XOR<DocumentUpdateWithoutFranchiseInput, DocumentUncheckedUpdateWithoutFranchiseInput>
    create: XOR<DocumentCreateWithoutFranchiseInput, DocumentUncheckedCreateWithoutFranchiseInput>
  }

  export type DocumentUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: DocumentWhereUniqueInput
    data: XOR<DocumentUpdateWithoutFranchiseInput, DocumentUncheckedUpdateWithoutFranchiseInput>
  }

  export type DocumentUpdateManyWithWhereWithoutFranchiseInput = {
    where: DocumentScalarWhereInput
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type FranchiseCustomizationUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseCustomizationWhereUniqueInput
    update: XOR<FranchiseCustomizationUpdateWithoutFranchiseInput, FranchiseCustomizationUncheckedUpdateWithoutFranchiseInput>
    create: XOR<FranchiseCustomizationCreateWithoutFranchiseInput, FranchiseCustomizationUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseCustomizationUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseCustomizationWhereUniqueInput
    data: XOR<FranchiseCustomizationUpdateWithoutFranchiseInput, FranchiseCustomizationUncheckedUpdateWithoutFranchiseInput>
  }

  export type FranchiseCustomizationUpdateManyWithWhereWithoutFranchiseInput = {
    where: FranchiseCustomizationScalarWhereInput
    data: XOR<FranchiseCustomizationUpdateManyMutationInput, FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type FranchiseCustomizationScalarWhereInput = {
    AND?: FranchiseCustomizationScalarWhereInput | FranchiseCustomizationScalarWhereInput[]
    OR?: FranchiseCustomizationScalarWhereInput[]
    NOT?: FranchiseCustomizationScalarWhereInput | FranchiseCustomizationScalarWhereInput[]
    id?: StringFilter<"FranchiseCustomization"> | string
    franchiseId?: StringFilter<"FranchiseCustomization"> | string
    customizationId?: StringFilter<"FranchiseCustomization"> | string
    active?: BoolFilter<"FranchiseCustomization"> | boolean
    activatedAt?: DateTimeFilter<"FranchiseCustomization"> | Date | string
    deactivatedAt?: DateTimeNullableFilter<"FranchiseCustomization"> | Date | string | null
    updatedAt?: DateTimeFilter<"FranchiseCustomization"> | Date | string
  }

  export type FranchiseIntegrationUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseIntegrationWhereUniqueInput
    update: XOR<FranchiseIntegrationUpdateWithoutFranchiseInput, FranchiseIntegrationUncheckedUpdateWithoutFranchiseInput>
    create: XOR<FranchiseIntegrationCreateWithoutFranchiseInput, FranchiseIntegrationUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseIntegrationUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseIntegrationWhereUniqueInput
    data: XOR<FranchiseIntegrationUpdateWithoutFranchiseInput, FranchiseIntegrationUncheckedUpdateWithoutFranchiseInput>
  }

  export type FranchiseIntegrationUpdateManyWithWhereWithoutFranchiseInput = {
    where: FranchiseIntegrationScalarWhereInput
    data: XOR<FranchiseIntegrationUpdateManyMutationInput, FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type FranchiseIntegrationScalarWhereInput = {
    AND?: FranchiseIntegrationScalarWhereInput | FranchiseIntegrationScalarWhereInput[]
    OR?: FranchiseIntegrationScalarWhereInput[]
    NOT?: FranchiseIntegrationScalarWhereInput | FranchiseIntegrationScalarWhereInput[]
    id?: StringFilter<"FranchiseIntegration"> | string
    franchiseId?: StringFilter<"FranchiseIntegration"> | string
    integrationId?: StringFilter<"FranchiseIntegration"> | string
    active?: BoolFilter<"FranchiseIntegration"> | boolean
    activatedAt?: DateTimeFilter<"FranchiseIntegration"> | Date | string
    deactivatedAt?: DateTimeNullableFilter<"FranchiseIntegration"> | Date | string | null
    updatedAt?: DateTimeFilter<"FranchiseIntegration"> | Date | string
  }

  export type FranchiseNoteUpsertWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseNoteWhereUniqueInput
    update: XOR<FranchiseNoteUpdateWithoutFranchiseInput, FranchiseNoteUncheckedUpdateWithoutFranchiseInput>
    create: XOR<FranchiseNoteCreateWithoutFranchiseInput, FranchiseNoteUncheckedCreateWithoutFranchiseInput>
  }

  export type FranchiseNoteUpdateWithWhereUniqueWithoutFranchiseInput = {
    where: FranchiseNoteWhereUniqueInput
    data: XOR<FranchiseNoteUpdateWithoutFranchiseInput, FranchiseNoteUncheckedUpdateWithoutFranchiseInput>
  }

  export type FranchiseNoteUpdateManyWithWhereWithoutFranchiseInput = {
    where: FranchiseNoteScalarWhereInput
    data: XOR<FranchiseNoteUpdateManyMutationInput, FranchiseNoteUncheckedUpdateManyWithoutFranchiseInput>
  }

  export type FranchiseCreateWithoutResponsibilitiesInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedFranchisesInput
    contacts?: FranchiseContactCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleCreateNestedManyWithoutFranchiseInput
    documents?: DocumentCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUncheckedCreateWithoutResponsibilitiesInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    contacts?: FranchiseContactUncheckedCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleUncheckedCreateNestedManyWithoutFranchiseInput
    documents?: DocumentUncheckedCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationUncheckedCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationUncheckedCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseCreateOrConnectWithoutResponsibilitiesInput = {
    where: FranchiseWhereUniqueInput
    create: XOR<FranchiseCreateWithoutResponsibilitiesInput, FranchiseUncheckedCreateWithoutResponsibilitiesInput>
  }

  export type AnalystCreateWithoutMainResponsibilitiesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    backupResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateWithoutMainResponsibilitiesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    backupResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationUncheckedCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystCreateOrConnectWithoutMainResponsibilitiesInput = {
    where: AnalystWhereUniqueInput
    create: XOR<AnalystCreateWithoutMainResponsibilitiesInput, AnalystUncheckedCreateWithoutMainResponsibilitiesInput>
  }

  export type AnalystCreateWithoutBackupResponsibilitiesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput
    authoredNotes?: FranchiseNoteCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateWithoutBackupResponsibilitiesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput
    authoredNotes?: FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationUncheckedCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystCreateOrConnectWithoutBackupResponsibilitiesInput = {
    where: AnalystWhereUniqueInput
    create: XOR<AnalystCreateWithoutBackupResponsibilitiesInput, AnalystUncheckedCreateWithoutBackupResponsibilitiesInput>
  }

  export type FranchiseUpsertWithoutResponsibilitiesInput = {
    update: XOR<FranchiseUpdateWithoutResponsibilitiesInput, FranchiseUncheckedUpdateWithoutResponsibilitiesInput>
    create: XOR<FranchiseCreateWithoutResponsibilitiesInput, FranchiseUncheckedCreateWithoutResponsibilitiesInput>
    where?: FranchiseWhereInput
  }

  export type FranchiseUpdateToOneWithWhereWithoutResponsibilitiesInput = {
    where?: FranchiseWhereInput
    data: XOR<FranchiseUpdateWithoutResponsibilitiesInput, FranchiseUncheckedUpdateWithoutResponsibilitiesInput>
  }

  export type FranchiseUpdateWithoutResponsibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedFranchisesNestedInput
    contacts?: FranchiseContactUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateWithoutResponsibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    contacts?: FranchiseContactUncheckedUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUncheckedUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type AnalystUpsertWithoutMainResponsibilitiesInput = {
    update: XOR<AnalystUpdateWithoutMainResponsibilitiesInput, AnalystUncheckedUpdateWithoutMainResponsibilitiesInput>
    create: XOR<AnalystCreateWithoutMainResponsibilitiesInput, AnalystUncheckedCreateWithoutMainResponsibilitiesInput>
    where?: AnalystWhereInput
  }

  export type AnalystUpdateToOneWithWhereWithoutMainResponsibilitiesInput = {
    where?: AnalystWhereInput
    data: XOR<AnalystUpdateWithoutMainResponsibilitiesInput, AnalystUncheckedUpdateWithoutMainResponsibilitiesInput>
  }

  export type AnalystUpdateWithoutMainResponsibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    backupResponsibilities?: FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateWithoutMainResponsibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    backupResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUncheckedUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUpsertWithoutBackupResponsibilitiesInput = {
    update: XOR<AnalystUpdateWithoutBackupResponsibilitiesInput, AnalystUncheckedUpdateWithoutBackupResponsibilitiesInput>
    create: XOR<AnalystCreateWithoutBackupResponsibilitiesInput, AnalystUncheckedCreateWithoutBackupResponsibilitiesInput>
    where?: AnalystWhereInput
  }

  export type AnalystUpdateToOneWithWhereWithoutBackupResponsibilitiesInput = {
    where?: AnalystWhereInput
    data: XOR<AnalystUpdateWithoutBackupResponsibilitiesInput, AnalystUncheckedUpdateWithoutBackupResponsibilitiesInput>
  }

  export type AnalystUpdateWithoutBackupResponsibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput
    authoredNotes?: FranchiseNoteUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateWithoutBackupResponsibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput
    authoredNotes?: FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUncheckedUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystCreateWithoutUpdatedContactsInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateWithoutUpdatedContactsInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationUncheckedCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystCreateOrConnectWithoutUpdatedContactsInput = {
    where: AnalystWhereUniqueInput
    create: XOR<AnalystCreateWithoutUpdatedContactsInput, AnalystUncheckedCreateWithoutUpdatedContactsInput>
  }

  export type FranchiseCreateWithoutContactsInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedFranchisesInput
    responsibilities?: FranchiseResponsibilityCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleCreateNestedManyWithoutFranchiseInput
    documents?: DocumentCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUncheckedCreateWithoutContactsInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    responsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleUncheckedCreateNestedManyWithoutFranchiseInput
    documents?: DocumentUncheckedCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationUncheckedCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationUncheckedCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseCreateOrConnectWithoutContactsInput = {
    where: FranchiseWhereUniqueInput
    create: XOR<FranchiseCreateWithoutContactsInput, FranchiseUncheckedCreateWithoutContactsInput>
  }

  export type AnalystUpsertWithoutUpdatedContactsInput = {
    update: XOR<AnalystUpdateWithoutUpdatedContactsInput, AnalystUncheckedUpdateWithoutUpdatedContactsInput>
    create: XOR<AnalystCreateWithoutUpdatedContactsInput, AnalystUncheckedCreateWithoutUpdatedContactsInput>
    where?: AnalystWhereInput
  }

  export type AnalystUpdateToOneWithWhereWithoutUpdatedContactsInput = {
    where?: AnalystWhereInput
    data: XOR<AnalystUpdateWithoutUpdatedContactsInput, AnalystUncheckedUpdateWithoutUpdatedContactsInput>
  }

  export type AnalystUpdateWithoutUpdatedContactsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateWithoutUpdatedContactsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUncheckedUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type FranchiseUpsertWithoutContactsInput = {
    update: XOR<FranchiseUpdateWithoutContactsInput, FranchiseUncheckedUpdateWithoutContactsInput>
    create: XOR<FranchiseCreateWithoutContactsInput, FranchiseUncheckedCreateWithoutContactsInput>
    where?: FranchiseWhereInput
  }

  export type FranchiseUpdateToOneWithWhereWithoutContactsInput = {
    where?: FranchiseWhereInput
    data: XOR<FranchiseUpdateWithoutContactsInput, FranchiseUncheckedUpdateWithoutContactsInput>
  }

  export type FranchiseUpdateWithoutContactsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedFranchisesNestedInput
    responsibilities?: FranchiseResponsibilityUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateWithoutContactsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    responsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUncheckedUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type AnalystCreateWithoutUpdatedRulesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateWithoutUpdatedRulesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationUncheckedCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystCreateOrConnectWithoutUpdatedRulesInput = {
    where: AnalystWhereUniqueInput
    create: XOR<AnalystCreateWithoutUpdatedRulesInput, AnalystUncheckedCreateWithoutUpdatedRulesInput>
  }

  export type FranchiseCreateWithoutRulesInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedFranchisesInput
    responsibilities?: FranchiseResponsibilityCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactCreateNestedManyWithoutFranchiseInput
    documents?: DocumentCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUncheckedCreateWithoutRulesInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    responsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactUncheckedCreateNestedManyWithoutFranchiseInput
    documents?: DocumentUncheckedCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationUncheckedCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationUncheckedCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseCreateOrConnectWithoutRulesInput = {
    where: FranchiseWhereUniqueInput
    create: XOR<FranchiseCreateWithoutRulesInput, FranchiseUncheckedCreateWithoutRulesInput>
  }

  export type DocumentCreateWithoutRuleInput = {
    id?: string
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedDocumentsInput
    franchise: FranchiseCreateNestedOneWithoutDocumentsInput
    customization?: CustomizationCreateNestedOneWithoutDocumentsInput
    integration?: IntegrationCreateNestedOneWithoutDocumentsInput
  }

  export type DocumentUncheckedCreateWithoutRuleInput = {
    id?: string
    franchiseId: string
    customizationId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type DocumentCreateOrConnectWithoutRuleInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutRuleInput, DocumentUncheckedCreateWithoutRuleInput>
  }

  export type DocumentCreateManyRuleInputEnvelope = {
    data: DocumentCreateManyRuleInput | DocumentCreateManyRuleInput[]
    skipDuplicates?: boolean
  }

  export type AnalystUpsertWithoutUpdatedRulesInput = {
    update: XOR<AnalystUpdateWithoutUpdatedRulesInput, AnalystUncheckedUpdateWithoutUpdatedRulesInput>
    create: XOR<AnalystCreateWithoutUpdatedRulesInput, AnalystUncheckedCreateWithoutUpdatedRulesInput>
    where?: AnalystWhereInput
  }

  export type AnalystUpdateToOneWithWhereWithoutUpdatedRulesInput = {
    where?: AnalystWhereInput
    data: XOR<AnalystUpdateWithoutUpdatedRulesInput, AnalystUncheckedUpdateWithoutUpdatedRulesInput>
  }

  export type AnalystUpdateWithoutUpdatedRulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateWithoutUpdatedRulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUncheckedUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type FranchiseUpsertWithoutRulesInput = {
    update: XOR<FranchiseUpdateWithoutRulesInput, FranchiseUncheckedUpdateWithoutRulesInput>
    create: XOR<FranchiseCreateWithoutRulesInput, FranchiseUncheckedCreateWithoutRulesInput>
    where?: FranchiseWhereInput
  }

  export type FranchiseUpdateToOneWithWhereWithoutRulesInput = {
    where?: FranchiseWhereInput
    data: XOR<FranchiseUpdateWithoutRulesInput, FranchiseUncheckedUpdateWithoutRulesInput>
  }

  export type FranchiseUpdateWithoutRulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedFranchisesNestedInput
    responsibilities?: FranchiseResponsibilityUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateWithoutRulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    responsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUncheckedUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type DocumentUpsertWithWhereUniqueWithoutRuleInput = {
    where: DocumentWhereUniqueInput
    update: XOR<DocumentUpdateWithoutRuleInput, DocumentUncheckedUpdateWithoutRuleInput>
    create: XOR<DocumentCreateWithoutRuleInput, DocumentUncheckedCreateWithoutRuleInput>
  }

  export type DocumentUpdateWithWhereUniqueWithoutRuleInput = {
    where: DocumentWhereUniqueInput
    data: XOR<DocumentUpdateWithoutRuleInput, DocumentUncheckedUpdateWithoutRuleInput>
  }

  export type DocumentUpdateManyWithWhereWithoutRuleInput = {
    where: DocumentScalarWhereInput
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyWithoutRuleInput>
  }

  export type AnalystCreateWithoutUpdatedDocumentsInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateWithoutUpdatedDocumentsInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationUncheckedCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystCreateOrConnectWithoutUpdatedDocumentsInput = {
    where: AnalystWhereUniqueInput
    create: XOR<AnalystCreateWithoutUpdatedDocumentsInput, AnalystUncheckedCreateWithoutUpdatedDocumentsInput>
  }

  export type FranchiseCreateWithoutDocumentsInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedFranchisesInput
    responsibilities?: FranchiseResponsibilityCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUncheckedCreateWithoutDocumentsInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    responsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactUncheckedCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleUncheckedCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationUncheckedCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationUncheckedCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseCreateOrConnectWithoutDocumentsInput = {
    where: FranchiseWhereUniqueInput
    create: XOR<FranchiseCreateWithoutDocumentsInput, FranchiseUncheckedCreateWithoutDocumentsInput>
  }

  export type BusinessRuleCreateWithoutDocumentsInput = {
    id?: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedRulesInput
    franchise: FranchiseCreateNestedOneWithoutRulesInput
  }

  export type BusinessRuleUncheckedCreateWithoutDocumentsInput = {
    id?: string
    franchiseId: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type BusinessRuleCreateOrConnectWithoutDocumentsInput = {
    where: BusinessRuleWhereUniqueInput
    create: XOR<BusinessRuleCreateWithoutDocumentsInput, BusinessRuleUncheckedCreateWithoutDocumentsInput>
  }

  export type CustomizationCreateWithoutDocumentsInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    author?: AnalystCreateNestedOneWithoutCreatedCustomizationsInput
    franchises?: FranchiseCustomizationCreateNestedManyWithoutCustomizationInput
  }

  export type CustomizationUncheckedCreateWithoutDocumentsInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId?: string
    franchises?: FranchiseCustomizationUncheckedCreateNestedManyWithoutCustomizationInput
  }

  export type CustomizationCreateOrConnectWithoutDocumentsInput = {
    where: CustomizationWhereUniqueInput
    create: XOR<CustomizationCreateWithoutDocumentsInput, CustomizationUncheckedCreateWithoutDocumentsInput>
  }

  export type IntegrationCreateWithoutDocumentsInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    author?: AnalystCreateNestedOneWithoutCreatedIntegrationsInput
    franchises?: FranchiseIntegrationCreateNestedManyWithoutIntegrationInput
  }

  export type IntegrationUncheckedCreateWithoutDocumentsInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId?: string
    franchises?: FranchiseIntegrationUncheckedCreateNestedManyWithoutIntegrationInput
  }

  export type IntegrationCreateOrConnectWithoutDocumentsInput = {
    where: IntegrationWhereUniqueInput
    create: XOR<IntegrationCreateWithoutDocumentsInput, IntegrationUncheckedCreateWithoutDocumentsInput>
  }

  export type AnalystUpsertWithoutUpdatedDocumentsInput = {
    update: XOR<AnalystUpdateWithoutUpdatedDocumentsInput, AnalystUncheckedUpdateWithoutUpdatedDocumentsInput>
    create: XOR<AnalystCreateWithoutUpdatedDocumentsInput, AnalystUncheckedCreateWithoutUpdatedDocumentsInput>
    where?: AnalystWhereInput
  }

  export type AnalystUpdateToOneWithWhereWithoutUpdatedDocumentsInput = {
    where?: AnalystWhereInput
    data: XOR<AnalystUpdateWithoutUpdatedDocumentsInput, AnalystUncheckedUpdateWithoutUpdatedDocumentsInput>
  }

  export type AnalystUpdateWithoutUpdatedDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateWithoutUpdatedDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUncheckedUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type FranchiseUpsertWithoutDocumentsInput = {
    update: XOR<FranchiseUpdateWithoutDocumentsInput, FranchiseUncheckedUpdateWithoutDocumentsInput>
    create: XOR<FranchiseCreateWithoutDocumentsInput, FranchiseUncheckedCreateWithoutDocumentsInput>
    where?: FranchiseWhereInput
  }

  export type FranchiseUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: FranchiseWhereInput
    data: XOR<FranchiseUpdateWithoutDocumentsInput, FranchiseUncheckedUpdateWithoutDocumentsInput>
  }

  export type FranchiseUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedFranchisesNestedInput
    responsibilities?: FranchiseResponsibilityUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    responsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUncheckedUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUncheckedUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type BusinessRuleUpsertWithoutDocumentsInput = {
    update: XOR<BusinessRuleUpdateWithoutDocumentsInput, BusinessRuleUncheckedUpdateWithoutDocumentsInput>
    create: XOR<BusinessRuleCreateWithoutDocumentsInput, BusinessRuleUncheckedCreateWithoutDocumentsInput>
    where?: BusinessRuleWhereInput
  }

  export type BusinessRuleUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: BusinessRuleWhereInput
    data: XOR<BusinessRuleUpdateWithoutDocumentsInput, BusinessRuleUncheckedUpdateWithoutDocumentsInput>
  }

  export type BusinessRuleUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedRulesNestedInput
    franchise?: FranchiseUpdateOneRequiredWithoutRulesNestedInput
  }

  export type BusinessRuleUncheckedUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CustomizationUpsertWithoutDocumentsInput = {
    update: XOR<CustomizationUpdateWithoutDocumentsInput, CustomizationUncheckedUpdateWithoutDocumentsInput>
    create: XOR<CustomizationCreateWithoutDocumentsInput, CustomizationUncheckedCreateWithoutDocumentsInput>
    where?: CustomizationWhereInput
  }

  export type CustomizationUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: CustomizationWhereInput
    data: XOR<CustomizationUpdateWithoutDocumentsInput, CustomizationUncheckedUpdateWithoutDocumentsInput>
  }

  export type CustomizationUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    author?: AnalystUpdateOneRequiredWithoutCreatedCustomizationsNestedInput
    franchises?: FranchiseCustomizationUpdateManyWithoutCustomizationNestedInput
  }

  export type CustomizationUncheckedUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    franchises?: FranchiseCustomizationUncheckedUpdateManyWithoutCustomizationNestedInput
  }

  export type IntegrationUpsertWithoutDocumentsInput = {
    update: XOR<IntegrationUpdateWithoutDocumentsInput, IntegrationUncheckedUpdateWithoutDocumentsInput>
    create: XOR<IntegrationCreateWithoutDocumentsInput, IntegrationUncheckedCreateWithoutDocumentsInput>
    where?: IntegrationWhereInput
  }

  export type IntegrationUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: IntegrationWhereInput
    data: XOR<IntegrationUpdateWithoutDocumentsInput, IntegrationUncheckedUpdateWithoutDocumentsInput>
  }

  export type IntegrationUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    author?: AnalystUpdateOneRequiredWithoutCreatedIntegrationsNestedInput
    franchises?: FranchiseIntegrationUpdateManyWithoutIntegrationNestedInput
  }

  export type IntegrationUncheckedUpdateWithoutDocumentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    franchises?: FranchiseIntegrationUncheckedUpdateManyWithoutIntegrationNestedInput
  }

  export type AnalystCreateWithoutCreatedCustomizationsInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentCreateNestedManyWithoutLastUpdatedByInput
    createdIntegrations?: IntegrationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateWithoutCreatedCustomizationsInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdIntegrations?: IntegrationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystCreateOrConnectWithoutCreatedCustomizationsInput = {
    where: AnalystWhereUniqueInput
    create: XOR<AnalystCreateWithoutCreatedCustomizationsInput, AnalystUncheckedCreateWithoutCreatedCustomizationsInput>
  }

  export type FranchiseCustomizationCreateWithoutCustomizationInput = {
    id?: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutCustomizationsInput
  }

  export type FranchiseCustomizationUncheckedCreateWithoutCustomizationInput = {
    id?: string
    franchiseId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseCustomizationCreateOrConnectWithoutCustomizationInput = {
    where: FranchiseCustomizationWhereUniqueInput
    create: XOR<FranchiseCustomizationCreateWithoutCustomizationInput, FranchiseCustomizationUncheckedCreateWithoutCustomizationInput>
  }

  export type FranchiseCustomizationCreateManyCustomizationInputEnvelope = {
    data: FranchiseCustomizationCreateManyCustomizationInput | FranchiseCustomizationCreateManyCustomizationInput[]
    skipDuplicates?: boolean
  }

  export type DocumentCreateWithoutCustomizationInput = {
    id?: string
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedDocumentsInput
    franchise: FranchiseCreateNestedOneWithoutDocumentsInput
    rule?: BusinessRuleCreateNestedOneWithoutDocumentsInput
    integration?: IntegrationCreateNestedOneWithoutDocumentsInput
  }

  export type DocumentUncheckedCreateWithoutCustomizationInput = {
    id?: string
    franchiseId: string
    ruleId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type DocumentCreateOrConnectWithoutCustomizationInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutCustomizationInput, DocumentUncheckedCreateWithoutCustomizationInput>
  }

  export type DocumentCreateManyCustomizationInputEnvelope = {
    data: DocumentCreateManyCustomizationInput | DocumentCreateManyCustomizationInput[]
    skipDuplicates?: boolean
  }

  export type AnalystUpsertWithoutCreatedCustomizationsInput = {
    update: XOR<AnalystUpdateWithoutCreatedCustomizationsInput, AnalystUncheckedUpdateWithoutCreatedCustomizationsInput>
    create: XOR<AnalystCreateWithoutCreatedCustomizationsInput, AnalystUncheckedCreateWithoutCreatedCustomizationsInput>
    where?: AnalystWhereInput
  }

  export type AnalystUpdateToOneWithWhereWithoutCreatedCustomizationsInput = {
    where?: AnalystWhereInput
    data: XOR<AnalystUpdateWithoutCreatedCustomizationsInput, AnalystUncheckedUpdateWithoutCreatedCustomizationsInput>
  }

  export type AnalystUpdateWithoutCreatedCustomizationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUpdateManyWithoutLastUpdatedByNestedInput
    createdIntegrations?: IntegrationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateWithoutCreatedCustomizationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdIntegrations?: IntegrationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type FranchiseCustomizationUpsertWithWhereUniqueWithoutCustomizationInput = {
    where: FranchiseCustomizationWhereUniqueInput
    update: XOR<FranchiseCustomizationUpdateWithoutCustomizationInput, FranchiseCustomizationUncheckedUpdateWithoutCustomizationInput>
    create: XOR<FranchiseCustomizationCreateWithoutCustomizationInput, FranchiseCustomizationUncheckedCreateWithoutCustomizationInput>
  }

  export type FranchiseCustomizationUpdateWithWhereUniqueWithoutCustomizationInput = {
    where: FranchiseCustomizationWhereUniqueInput
    data: XOR<FranchiseCustomizationUpdateWithoutCustomizationInput, FranchiseCustomizationUncheckedUpdateWithoutCustomizationInput>
  }

  export type FranchiseCustomizationUpdateManyWithWhereWithoutCustomizationInput = {
    where: FranchiseCustomizationScalarWhereInput
    data: XOR<FranchiseCustomizationUpdateManyMutationInput, FranchiseCustomizationUncheckedUpdateManyWithoutCustomizationInput>
  }

  export type DocumentUpsertWithWhereUniqueWithoutCustomizationInput = {
    where: DocumentWhereUniqueInput
    update: XOR<DocumentUpdateWithoutCustomizationInput, DocumentUncheckedUpdateWithoutCustomizationInput>
    create: XOR<DocumentCreateWithoutCustomizationInput, DocumentUncheckedCreateWithoutCustomizationInput>
  }

  export type DocumentUpdateWithWhereUniqueWithoutCustomizationInput = {
    where: DocumentWhereUniqueInput
    data: XOR<DocumentUpdateWithoutCustomizationInput, DocumentUncheckedUpdateWithoutCustomizationInput>
  }

  export type DocumentUpdateManyWithWhereWithoutCustomizationInput = {
    where: DocumentScalarWhereInput
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyWithoutCustomizationInput>
  }

  export type FranchiseCreateWithoutCustomizationsInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedFranchisesInput
    responsibilities?: FranchiseResponsibilityCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleCreateNestedManyWithoutFranchiseInput
    documents?: DocumentCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUncheckedCreateWithoutCustomizationsInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    responsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactUncheckedCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleUncheckedCreateNestedManyWithoutFranchiseInput
    documents?: DocumentUncheckedCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationUncheckedCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseCreateOrConnectWithoutCustomizationsInput = {
    where: FranchiseWhereUniqueInput
    create: XOR<FranchiseCreateWithoutCustomizationsInput, FranchiseUncheckedCreateWithoutCustomizationsInput>
  }

  export type CustomizationCreateWithoutFranchisesInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    author?: AnalystCreateNestedOneWithoutCreatedCustomizationsInput
    documents?: DocumentCreateNestedManyWithoutCustomizationInput
  }

  export type CustomizationUncheckedCreateWithoutFranchisesInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId?: string
    documents?: DocumentUncheckedCreateNestedManyWithoutCustomizationInput
  }

  export type CustomizationCreateOrConnectWithoutFranchisesInput = {
    where: CustomizationWhereUniqueInput
    create: XOR<CustomizationCreateWithoutFranchisesInput, CustomizationUncheckedCreateWithoutFranchisesInput>
  }

  export type FranchiseUpsertWithoutCustomizationsInput = {
    update: XOR<FranchiseUpdateWithoutCustomizationsInput, FranchiseUncheckedUpdateWithoutCustomizationsInput>
    create: XOR<FranchiseCreateWithoutCustomizationsInput, FranchiseUncheckedCreateWithoutCustomizationsInput>
    where?: FranchiseWhereInput
  }

  export type FranchiseUpdateToOneWithWhereWithoutCustomizationsInput = {
    where?: FranchiseWhereInput
    data: XOR<FranchiseUpdateWithoutCustomizationsInput, FranchiseUncheckedUpdateWithoutCustomizationsInput>
  }

  export type FranchiseUpdateWithoutCustomizationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedFranchisesNestedInput
    responsibilities?: FranchiseResponsibilityUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateWithoutCustomizationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    responsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUncheckedUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUncheckedUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type CustomizationUpsertWithoutFranchisesInput = {
    update: XOR<CustomizationUpdateWithoutFranchisesInput, CustomizationUncheckedUpdateWithoutFranchisesInput>
    create: XOR<CustomizationCreateWithoutFranchisesInput, CustomizationUncheckedCreateWithoutFranchisesInput>
    where?: CustomizationWhereInput
  }

  export type CustomizationUpdateToOneWithWhereWithoutFranchisesInput = {
    where?: CustomizationWhereInput
    data: XOR<CustomizationUpdateWithoutFranchisesInput, CustomizationUncheckedUpdateWithoutFranchisesInput>
  }

  export type CustomizationUpdateWithoutFranchisesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    author?: AnalystUpdateOneRequiredWithoutCreatedCustomizationsNestedInput
    documents?: DocumentUpdateManyWithoutCustomizationNestedInput
  }

  export type CustomizationUncheckedUpdateWithoutFranchisesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    documents?: DocumentUncheckedUpdateManyWithoutCustomizationNestedInput
  }

  export type AnalystCreateWithoutCreatedIntegrationsInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateWithoutCreatedIntegrationsInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput
    authoredNotes?: FranchiseNoteUncheckedCreateNestedManyWithoutAuthorInput
    updatedFranchises?: FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystCreateOrConnectWithoutCreatedIntegrationsInput = {
    where: AnalystWhereUniqueInput
    create: XOR<AnalystCreateWithoutCreatedIntegrationsInput, AnalystUncheckedCreateWithoutCreatedIntegrationsInput>
  }

  export type FranchiseIntegrationCreateWithoutIntegrationInput = {
    id?: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
    franchise: FranchiseCreateNestedOneWithoutIntegrationsInput
  }

  export type FranchiseIntegrationUncheckedCreateWithoutIntegrationInput = {
    id?: string
    franchiseId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseIntegrationCreateOrConnectWithoutIntegrationInput = {
    where: FranchiseIntegrationWhereUniqueInput
    create: XOR<FranchiseIntegrationCreateWithoutIntegrationInput, FranchiseIntegrationUncheckedCreateWithoutIntegrationInput>
  }

  export type FranchiseIntegrationCreateManyIntegrationInputEnvelope = {
    data: FranchiseIntegrationCreateManyIntegrationInput | FranchiseIntegrationCreateManyIntegrationInput[]
    skipDuplicates?: boolean
  }

  export type DocumentCreateWithoutIntegrationInput = {
    id?: string
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedDocumentsInput
    franchise: FranchiseCreateNestedOneWithoutDocumentsInput
    rule?: BusinessRuleCreateNestedOneWithoutDocumentsInput
    customization?: CustomizationCreateNestedOneWithoutDocumentsInput
  }

  export type DocumentUncheckedCreateWithoutIntegrationInput = {
    id?: string
    franchiseId: string
    ruleId?: string | null
    customizationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type DocumentCreateOrConnectWithoutIntegrationInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutIntegrationInput, DocumentUncheckedCreateWithoutIntegrationInput>
  }

  export type DocumentCreateManyIntegrationInputEnvelope = {
    data: DocumentCreateManyIntegrationInput | DocumentCreateManyIntegrationInput[]
    skipDuplicates?: boolean
  }

  export type AnalystUpsertWithoutCreatedIntegrationsInput = {
    update: XOR<AnalystUpdateWithoutCreatedIntegrationsInput, AnalystUncheckedUpdateWithoutCreatedIntegrationsInput>
    create: XOR<AnalystCreateWithoutCreatedIntegrationsInput, AnalystUncheckedCreateWithoutCreatedIntegrationsInput>
    where?: AnalystWhereInput
  }

  export type AnalystUpdateToOneWithWhereWithoutCreatedIntegrationsInput = {
    where?: AnalystWhereInput
    data: XOR<AnalystUpdateWithoutCreatedIntegrationsInput, AnalystUncheckedUpdateWithoutCreatedIntegrationsInput>
  }

  export type AnalystUpdateWithoutCreatedIntegrationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateWithoutCreatedIntegrationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput
    authoredNotes?: FranchiseNoteUncheckedUpdateManyWithoutAuthorNestedInput
    updatedFranchises?: FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type FranchiseIntegrationUpsertWithWhereUniqueWithoutIntegrationInput = {
    where: FranchiseIntegrationWhereUniqueInput
    update: XOR<FranchiseIntegrationUpdateWithoutIntegrationInput, FranchiseIntegrationUncheckedUpdateWithoutIntegrationInput>
    create: XOR<FranchiseIntegrationCreateWithoutIntegrationInput, FranchiseIntegrationUncheckedCreateWithoutIntegrationInput>
  }

  export type FranchiseIntegrationUpdateWithWhereUniqueWithoutIntegrationInput = {
    where: FranchiseIntegrationWhereUniqueInput
    data: XOR<FranchiseIntegrationUpdateWithoutIntegrationInput, FranchiseIntegrationUncheckedUpdateWithoutIntegrationInput>
  }

  export type FranchiseIntegrationUpdateManyWithWhereWithoutIntegrationInput = {
    where: FranchiseIntegrationScalarWhereInput
    data: XOR<FranchiseIntegrationUpdateManyMutationInput, FranchiseIntegrationUncheckedUpdateManyWithoutIntegrationInput>
  }

  export type DocumentUpsertWithWhereUniqueWithoutIntegrationInput = {
    where: DocumentWhereUniqueInput
    update: XOR<DocumentUpdateWithoutIntegrationInput, DocumentUncheckedUpdateWithoutIntegrationInput>
    create: XOR<DocumentCreateWithoutIntegrationInput, DocumentUncheckedCreateWithoutIntegrationInput>
  }

  export type DocumentUpdateWithWhereUniqueWithoutIntegrationInput = {
    where: DocumentWhereUniqueInput
    data: XOR<DocumentUpdateWithoutIntegrationInput, DocumentUncheckedUpdateWithoutIntegrationInput>
  }

  export type DocumentUpdateManyWithWhereWithoutIntegrationInput = {
    where: DocumentScalarWhereInput
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyWithoutIntegrationInput>
  }

  export type FranchiseCreateWithoutIntegrationsInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedFranchisesInput
    responsibilities?: FranchiseResponsibilityCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleCreateNestedManyWithoutFranchiseInput
    documents?: DocumentCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUncheckedCreateWithoutIntegrationsInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    responsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactUncheckedCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleUncheckedCreateNestedManyWithoutFranchiseInput
    documents?: DocumentUncheckedCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationUncheckedCreateNestedManyWithoutFranchiseInput
    notes?: FranchiseNoteUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseCreateOrConnectWithoutIntegrationsInput = {
    where: FranchiseWhereUniqueInput
    create: XOR<FranchiseCreateWithoutIntegrationsInput, FranchiseUncheckedCreateWithoutIntegrationsInput>
  }

  export type IntegrationCreateWithoutFranchisesInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    author?: AnalystCreateNestedOneWithoutCreatedIntegrationsInput
    documents?: DocumentCreateNestedManyWithoutIntegrationInput
  }

  export type IntegrationUncheckedCreateWithoutFranchisesInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId?: string
    documents?: DocumentUncheckedCreateNestedManyWithoutIntegrationInput
  }

  export type IntegrationCreateOrConnectWithoutFranchisesInput = {
    where: IntegrationWhereUniqueInput
    create: XOR<IntegrationCreateWithoutFranchisesInput, IntegrationUncheckedCreateWithoutFranchisesInput>
  }

  export type FranchiseUpsertWithoutIntegrationsInput = {
    update: XOR<FranchiseUpdateWithoutIntegrationsInput, FranchiseUncheckedUpdateWithoutIntegrationsInput>
    create: XOR<FranchiseCreateWithoutIntegrationsInput, FranchiseUncheckedCreateWithoutIntegrationsInput>
    where?: FranchiseWhereInput
  }

  export type FranchiseUpdateToOneWithWhereWithoutIntegrationsInput = {
    where?: FranchiseWhereInput
    data: XOR<FranchiseUpdateWithoutIntegrationsInput, FranchiseUncheckedUpdateWithoutIntegrationsInput>
  }

  export type FranchiseUpdateWithoutIntegrationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedFranchisesNestedInput
    responsibilities?: FranchiseResponsibilityUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateWithoutIntegrationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    responsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUncheckedUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUncheckedUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type IntegrationUpsertWithoutFranchisesInput = {
    update: XOR<IntegrationUpdateWithoutFranchisesInput, IntegrationUncheckedUpdateWithoutFranchisesInput>
    create: XOR<IntegrationCreateWithoutFranchisesInput, IntegrationUncheckedCreateWithoutFranchisesInput>
    where?: IntegrationWhereInput
  }

  export type IntegrationUpdateToOneWithWhereWithoutFranchisesInput = {
    where?: IntegrationWhereInput
    data: XOR<IntegrationUpdateWithoutFranchisesInput, IntegrationUncheckedUpdateWithoutFranchisesInput>
  }

  export type IntegrationUpdateWithoutFranchisesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    author?: AnalystUpdateOneRequiredWithoutCreatedIntegrationsNestedInput
    documents?: DocumentUpdateManyWithoutIntegrationNestedInput
  }

  export type IntegrationUncheckedUpdateWithoutFranchisesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    documents?: DocumentUncheckedUpdateManyWithoutIntegrationNestedInput
  }

  export type FranchiseCreateWithoutNotesInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    lastUpdatedBy?: AnalystCreateNestedOneWithoutUpdatedFranchisesInput
    responsibilities?: FranchiseResponsibilityCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleCreateNestedManyWithoutFranchiseInput
    documents?: DocumentCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseUncheckedCreateWithoutNotesInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
    responsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutFranchiseInput
    contacts?: FranchiseContactUncheckedCreateNestedManyWithoutFranchiseInput
    rules?: BusinessRuleUncheckedCreateNestedManyWithoutFranchiseInput
    documents?: DocumentUncheckedCreateNestedManyWithoutFranchiseInput
    customizations?: FranchiseCustomizationUncheckedCreateNestedManyWithoutFranchiseInput
    integrations?: FranchiseIntegrationUncheckedCreateNestedManyWithoutFranchiseInput
  }

  export type FranchiseCreateOrConnectWithoutNotesInput = {
    where: FranchiseWhereUniqueInput
    create: XOR<FranchiseCreateWithoutNotesInput, FranchiseUncheckedCreateWithoutNotesInput>
  }

  export type AnalystCreateWithoutAuthoredNotesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityCreateNestedManyWithoutBackupAnalystInput
    updatedFranchises?: FranchiseCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationCreateNestedManyWithoutAuthorInput
  }

  export type AnalystUncheckedCreateWithoutAuthoredNotesInput = {
    id?: string
    name: string
    email: string
    password?: string
    role?: $Enums.Role
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutMainAnalystInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedCreateNestedManyWithoutBackupAnalystInput
    updatedFranchises?: FranchiseUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedContacts?: FranchiseContactUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedRules?: BusinessRuleUncheckedCreateNestedManyWithoutLastUpdatedByInput
    updatedDocuments?: DocumentUncheckedCreateNestedManyWithoutLastUpdatedByInput
    createdCustomizations?: CustomizationUncheckedCreateNestedManyWithoutAuthorInput
    createdIntegrations?: IntegrationUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type AnalystCreateOrConnectWithoutAuthoredNotesInput = {
    where: AnalystWhereUniqueInput
    create: XOR<AnalystCreateWithoutAuthoredNotesInput, AnalystUncheckedCreateWithoutAuthoredNotesInput>
  }

  export type FranchiseUpsertWithoutNotesInput = {
    update: XOR<FranchiseUpdateWithoutNotesInput, FranchiseUncheckedUpdateWithoutNotesInput>
    create: XOR<FranchiseCreateWithoutNotesInput, FranchiseUncheckedCreateWithoutNotesInput>
    where?: FranchiseWhereInput
  }

  export type FranchiseUpdateToOneWithWhereWithoutNotesInput = {
    where?: FranchiseWhereInput
    data: XOR<FranchiseUpdateWithoutNotesInput, FranchiseUncheckedUpdateWithoutNotesInput>
  }

  export type FranchiseUpdateWithoutNotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedFranchisesNestedInput
    responsibilities?: FranchiseResponsibilityUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateWithoutNotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    responsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUncheckedUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUncheckedUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type AnalystUpsertWithoutAuthoredNotesInput = {
    update: XOR<AnalystUpdateWithoutAuthoredNotesInput, AnalystUncheckedUpdateWithoutAuthoredNotesInput>
    create: XOR<AnalystCreateWithoutAuthoredNotesInput, AnalystUncheckedCreateWithoutAuthoredNotesInput>
    where?: AnalystWhereInput
  }

  export type AnalystUpdateToOneWithWhereWithoutAuthoredNotesInput = {
    where?: AnalystWhereInput
    data: XOR<AnalystUpdateWithoutAuthoredNotesInput, AnalystUncheckedUpdateWithoutAuthoredNotesInput>
  }

  export type AnalystUpdateWithoutAuthoredNotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUpdateManyWithoutBackupAnalystNestedInput
    updatedFranchises?: FranchiseUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUpdateManyWithoutAuthorNestedInput
  }

  export type AnalystUncheckedUpdateWithoutAuthoredNotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystNestedInput
    backupResponsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystNestedInput
    updatedFranchises?: FranchiseUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedContacts?: FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedRules?: BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    updatedDocuments?: DocumentUncheckedUpdateManyWithoutLastUpdatedByNestedInput
    createdCustomizations?: CustomizationUncheckedUpdateManyWithoutAuthorNestedInput
    createdIntegrations?: IntegrationUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type FranchiseResponsibilityCreateManyMainAnalystInput = {
    id?: string
    franchiseId: string
    backupAnalystId?: string | null
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
  }

  export type FranchiseResponsibilityCreateManyBackupAnalystInput = {
    id?: string
    franchiseId: string
    mainAnalystId: string
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
  }

  export type FranchiseNoteCreateManyAuthorInput = {
    id?: string
    franchiseId: string
    content: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FranchiseCreateManyLastUpdatedByInput = {
    id?: string
    name: string
    specialService?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FranchiseContactCreateManyLastUpdatedByInput = {
    id?: string
    franchiseId: string
    name: string
    email?: string | null
    phone?: string | null
    isMainContact?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BusinessRuleCreateManyLastUpdatedByInput = {
    id?: string
    franchiseId: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DocumentCreateManyLastUpdatedByInput = {
    id?: string
    franchiseId: string
    ruleId?: string | null
    customizationId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
  }

  export type CustomizationCreateManyAuthorInput = {
    id?: string
    name: string
    description?: string | null
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IntegrationCreateManyAuthorInput = {
    id?: string
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FranchiseResponsibilityUpdateWithoutMainAnalystInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutResponsibilitiesNestedInput
    backupAnalyst?: AnalystUpdateOneWithoutBackupResponsibilitiesNestedInput
  }

  export type FranchiseResponsibilityUncheckedUpdateWithoutMainAnalystInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    backupAnalystId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseResponsibilityUncheckedUpdateManyWithoutMainAnalystInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    backupAnalystId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseResponsibilityUpdateWithoutBackupAnalystInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutResponsibilitiesNestedInput
    mainAnalyst?: AnalystUpdateOneRequiredWithoutMainResponsibilitiesNestedInput
  }

  export type FranchiseResponsibilityUncheckedUpdateWithoutBackupAnalystInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    mainAnalystId?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseResponsibilityUncheckedUpdateManyWithoutBackupAnalystInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    mainAnalystId?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseNoteUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutNotesNestedInput
  }

  export type FranchiseNoteUncheckedUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseNoteUncheckedUpdateManyWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseUpdateWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    responsibilities?: FranchiseResponsibilityUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    responsibilities?: FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseNestedInput
    contacts?: FranchiseContactUncheckedUpdateManyWithoutFranchiseNestedInput
    rules?: BusinessRuleUncheckedUpdateManyWithoutFranchiseNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutFranchiseNestedInput
    customizations?: FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseNestedInput
    integrations?: FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseNestedInput
    notes?: FranchiseNoteUncheckedUpdateManyWithoutFranchiseNestedInput
  }

  export type FranchiseUncheckedUpdateManyWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    specialService?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseContactUpdateWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutContactsNestedInput
  }

  export type FranchiseContactUncheckedUpdateWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseContactUncheckedUpdateManyWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BusinessRuleUpdateWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutRulesNestedInput
    documents?: DocumentUpdateManyWithoutRuleNestedInput
  }

  export type BusinessRuleUncheckedUpdateWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    documents?: DocumentUncheckedUpdateManyWithoutRuleNestedInput
  }

  export type BusinessRuleUncheckedUpdateManyWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUpdateWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutDocumentsNestedInput
    rule?: BusinessRuleUpdateOneWithoutDocumentsNestedInput
    customization?: CustomizationUpdateOneWithoutDocumentsNestedInput
    integration?: IntegrationUpdateOneWithoutDocumentsNestedInput
  }

  export type DocumentUncheckedUpdateWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUncheckedUpdateManyWithoutLastUpdatedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CustomizationUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchises?: FranchiseCustomizationUpdateManyWithoutCustomizationNestedInput
    documents?: DocumentUpdateManyWithoutCustomizationNestedInput
  }

  export type CustomizationUncheckedUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchises?: FranchiseCustomizationUncheckedUpdateManyWithoutCustomizationNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutCustomizationNestedInput
  }

  export type CustomizationUncheckedUpdateManyWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntegrationUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchises?: FranchiseIntegrationUpdateManyWithoutIntegrationNestedInput
    documents?: DocumentUpdateManyWithoutIntegrationNestedInput
  }

  export type IntegrationUncheckedUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchises?: FranchiseIntegrationUncheckedUpdateManyWithoutIntegrationNestedInput
    documents?: DocumentUncheckedUpdateManyWithoutIntegrationNestedInput
  }

  export type IntegrationUncheckedUpdateManyWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseResponsibilityCreateManyFranchiseInput = {
    id?: string
    mainAnalystId: string
    backupAnalystId?: string | null
    startDate?: Date | string
    endDate?: Date | string | null
    active?: boolean
    updatedAt?: Date | string
  }

  export type FranchiseContactCreateManyFranchiseInput = {
    id?: string
    name: string
    email?: string | null
    phone?: string | null
    isMainContact?: boolean
    active?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type BusinessRuleCreateManyFranchiseInput = {
    id?: string
    title: string
    category?: string | null
    content?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type DocumentCreateManyFranchiseInput = {
    id?: string
    ruleId?: string | null
    customizationId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type FranchiseCustomizationCreateManyFranchiseInput = {
    id?: string
    customizationId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseIntegrationCreateManyFranchiseInput = {
    id?: string
    integrationId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type FranchiseNoteCreateManyFranchiseInput = {
    id?: string
    authorId: string
    content: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FranchiseResponsibilityUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mainAnalyst?: AnalystUpdateOneRequiredWithoutMainResponsibilitiesNestedInput
    backupAnalyst?: AnalystUpdateOneWithoutBackupResponsibilitiesNestedInput
  }

  export type FranchiseResponsibilityUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    mainAnalystId?: StringFieldUpdateOperationsInput | string
    backupAnalystId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseResponsibilityUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    mainAnalystId?: StringFieldUpdateOperationsInput | string
    backupAnalystId?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseContactUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedContactsNestedInput
  }

  export type FranchiseContactUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FranchiseContactUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    isMainContact?: BoolFieldUpdateOperationsInput | boolean
    active?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BusinessRuleUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedRulesNestedInput
    documents?: DocumentUpdateManyWithoutRuleNestedInput
  }

  export type BusinessRuleUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: DocumentUncheckedUpdateManyWithoutRuleNestedInput
  }

  export type BusinessRuleUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DocumentUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedDocumentsNestedInput
    rule?: BusinessRuleUpdateOneWithoutDocumentsNestedInput
    customization?: CustomizationUpdateOneWithoutDocumentsNestedInput
    integration?: IntegrationUpdateOneWithoutDocumentsNestedInput
  }

  export type DocumentUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DocumentUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FranchiseCustomizationUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    customization?: CustomizationUpdateOneRequiredWithoutFranchisesNestedInput
  }

  export type FranchiseCustomizationUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    customizationId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseCustomizationUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    customizationId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseIntegrationUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    integration?: IntegrationUpdateOneRequiredWithoutFranchisesNestedInput
  }

  export type FranchiseIntegrationUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    integrationId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseIntegrationUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    integrationId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseNoteUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    author?: AnalystUpdateOneRequiredWithoutAuthoredNotesNestedInput
  }

  export type FranchiseNoteUncheckedUpdateWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    authorId?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseNoteUncheckedUpdateManyWithoutFranchiseInput = {
    id?: StringFieldUpdateOperationsInput | string
    authorId?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentCreateManyRuleInput = {
    id?: string
    franchiseId: string
    customizationId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type DocumentUpdateWithoutRuleInput = {
    id?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedDocumentsNestedInput
    franchise?: FranchiseUpdateOneRequiredWithoutDocumentsNestedInput
    customization?: CustomizationUpdateOneWithoutDocumentsNestedInput
    integration?: IntegrationUpdateOneWithoutDocumentsNestedInput
  }

  export type DocumentUncheckedUpdateWithoutRuleInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DocumentUncheckedUpdateManyWithoutRuleInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FranchiseCustomizationCreateManyCustomizationInput = {
    id?: string
    franchiseId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type DocumentCreateManyCustomizationInput = {
    id?: string
    franchiseId: string
    ruleId?: string | null
    integrationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type FranchiseCustomizationUpdateWithoutCustomizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutCustomizationsNestedInput
  }

  export type FranchiseCustomizationUncheckedUpdateWithoutCustomizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseCustomizationUncheckedUpdateManyWithoutCustomizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUpdateWithoutCustomizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedDocumentsNestedInput
    franchise?: FranchiseUpdateOneRequiredWithoutDocumentsNestedInput
    rule?: BusinessRuleUpdateOneWithoutDocumentsNestedInput
    integration?: IntegrationUpdateOneWithoutDocumentsNestedInput
  }

  export type DocumentUncheckedUpdateWithoutCustomizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DocumentUncheckedUpdateManyWithoutCustomizationInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    integrationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FranchiseIntegrationCreateManyIntegrationInput = {
    id?: string
    franchiseId: string
    active?: boolean
    activatedAt?: Date | string
    deactivatedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type DocumentCreateManyIntegrationInput = {
    id?: string
    franchiseId: string
    ruleId?: string | null
    customizationId?: string | null
    filePath: string
    version?: number
    uploadedAt?: Date | string
    updatedAt?: Date | string
    updatedById?: string | null
  }

  export type FranchiseIntegrationUpdateWithoutIntegrationInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    franchise?: FranchiseUpdateOneRequiredWithoutIntegrationsNestedInput
  }

  export type FranchiseIntegrationUncheckedUpdateWithoutIntegrationInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FranchiseIntegrationUncheckedUpdateManyWithoutIntegrationInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deactivatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUpdateWithoutIntegrationInput = {
    id?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastUpdatedBy?: AnalystUpdateOneWithoutUpdatedDocumentsNestedInput
    franchise?: FranchiseUpdateOneRequiredWithoutDocumentsNestedInput
    rule?: BusinessRuleUpdateOneWithoutDocumentsNestedInput
    customization?: CustomizationUpdateOneWithoutDocumentsNestedInput
  }

  export type DocumentUncheckedUpdateWithoutIntegrationInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DocumentUncheckedUpdateManyWithoutIntegrationInput = {
    id?: StringFieldUpdateOperationsInput | string
    franchiseId?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    customizationId?: NullableStringFieldUpdateOperationsInput | string | null
    filePath?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    uploadedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedById?: NullableStringFieldUpdateOperationsInput | string | null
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