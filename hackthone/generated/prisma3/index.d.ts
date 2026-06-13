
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
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model Contact
 * 
 */
export type Contact = $Result.DefaultSelection<Prisma.$ContactPayload>
/**
 * Model SaleOrder
 * 
 */
export type SaleOrder = $Result.DefaultSelection<Prisma.$SaleOrderPayload>
/**
 * Model SaleOrderLine
 * 
 */
export type SaleOrderLine = $Result.DefaultSelection<Prisma.$SaleOrderLinePayload>
/**
 * Model PurchaseOrder
 * 
 */
export type PurchaseOrder = $Result.DefaultSelection<Prisma.$PurchaseOrderPayload>
/**
 * Model PurchaseOrderLine
 * 
 */
export type PurchaseOrderLine = $Result.DefaultSelection<Prisma.$PurchaseOrderLinePayload>
/**
 * Model BillOfMaterial
 * 
 */
export type BillOfMaterial = $Result.DefaultSelection<Prisma.$BillOfMaterialPayload>
/**
 * Model BOMLine
 * 
 */
export type BOMLine = $Result.DefaultSelection<Prisma.$BOMLinePayload>
/**
 * Model ManufacturingOrder
 * 
 */
export type ManufacturingOrder = $Result.DefaultSelection<Prisma.$ManufacturingOrderPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  USER: 'USER'
};

export type Role = (typeof Role)[keyof typeof Role]


export const ProcurementType: {
  PURCHASE: 'PURCHASE',
  MANUFACTURE: 'MANUFACTURE'
};

export type ProcurementType = (typeof ProcurementType)[keyof typeof ProcurementType]


export const SaleOrderStatus: {
  DRAFT: 'DRAFT',
  CONFIRMED: 'CONFIRMED',
  PARTIALLY_DELIVERED: 'PARTIALLY_DELIVERED',
  DELIVERED: 'DELIVERED'
};

export type SaleOrderStatus = (typeof SaleOrderStatus)[keyof typeof SaleOrderStatus]


export const PurchaseOrderStatus: {
  DRAFT: 'DRAFT',
  CONFIRMED: 'CONFIRMED',
  PARTIALLY_RECEIVED: 'PARTIALLY_RECEIVED',
  RECEIVED: 'RECEIVED'
};

export type PurchaseOrderStatus = (typeof PurchaseOrderStatus)[keyof typeof PurchaseOrderStatus]


export const ManufacturingOrderStatus: {
  DRAFT: 'DRAFT',
  CONFIRMED: 'CONFIRMED',
  IN_PROGRESS: 'IN_PROGRESS',
  TO_CLOSE: 'TO_CLOSE',
  DONE: 'DONE'
};

export type ManufacturingOrderStatus = (typeof ManufacturingOrderStatus)[keyof typeof ManufacturingOrderStatus]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type ProcurementType = $Enums.ProcurementType

export const ProcurementType: typeof $Enums.ProcurementType

export type SaleOrderStatus = $Enums.SaleOrderStatus

export const SaleOrderStatus: typeof $Enums.SaleOrderStatus

export type PurchaseOrderStatus = $Enums.PurchaseOrderStatus

export const PurchaseOrderStatus: typeof $Enums.PurchaseOrderStatus

export type ManufacturingOrderStatus = $Enums.ManufacturingOrderStatus

export const ManufacturingOrderStatus: typeof $Enums.ManufacturingOrderStatus

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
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
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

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


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs>;

  /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs>;

  /**
   * `prisma.contact`: Exposes CRUD operations for the **Contact** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Contacts
    * const contacts = await prisma.contact.findMany()
    * ```
    */
  get contact(): Prisma.ContactDelegate<ExtArgs>;

  /**
   * `prisma.saleOrder`: Exposes CRUD operations for the **SaleOrder** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SaleOrders
    * const saleOrders = await prisma.saleOrder.findMany()
    * ```
    */
  get saleOrder(): Prisma.SaleOrderDelegate<ExtArgs>;

  /**
   * `prisma.saleOrderLine`: Exposes CRUD operations for the **SaleOrderLine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SaleOrderLines
    * const saleOrderLines = await prisma.saleOrderLine.findMany()
    * ```
    */
  get saleOrderLine(): Prisma.SaleOrderLineDelegate<ExtArgs>;

  /**
   * `prisma.purchaseOrder`: Exposes CRUD operations for the **PurchaseOrder** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PurchaseOrders
    * const purchaseOrders = await prisma.purchaseOrder.findMany()
    * ```
    */
  get purchaseOrder(): Prisma.PurchaseOrderDelegate<ExtArgs>;

  /**
   * `prisma.purchaseOrderLine`: Exposes CRUD operations for the **PurchaseOrderLine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PurchaseOrderLines
    * const purchaseOrderLines = await prisma.purchaseOrderLine.findMany()
    * ```
    */
  get purchaseOrderLine(): Prisma.PurchaseOrderLineDelegate<ExtArgs>;

  /**
   * `prisma.billOfMaterial`: Exposes CRUD operations for the **BillOfMaterial** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BillOfMaterials
    * const billOfMaterials = await prisma.billOfMaterial.findMany()
    * ```
    */
  get billOfMaterial(): Prisma.BillOfMaterialDelegate<ExtArgs>;

  /**
   * `prisma.bOMLine`: Exposes CRUD operations for the **BOMLine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BOMLines
    * const bOMLines = await prisma.bOMLine.findMany()
    * ```
    */
  get bOMLine(): Prisma.BOMLineDelegate<ExtArgs>;

  /**
   * `prisma.manufacturingOrder`: Exposes CRUD operations for the **ManufacturingOrder** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ManufacturingOrders
    * const manufacturingOrders = await prisma.manufacturingOrder.findMany()
    * ```
    */
  get manufacturingOrder(): Prisma.ManufacturingOrderDelegate<ExtArgs>;

  /**
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs>;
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
  export import NotFoundError = runtime.NotFoundError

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
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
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
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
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
    User: 'User',
    Product: 'Product',
    Contact: 'Contact',
    SaleOrder: 'SaleOrder',
    SaleOrderLine: 'SaleOrderLine',
    PurchaseOrder: 'PurchaseOrder',
    PurchaseOrderLine: 'PurchaseOrderLine',
    BillOfMaterial: 'BillOfMaterial',
    BOMLine: 'BOMLine',
    ManufacturingOrder: 'ManufacturingOrder',
    AuditLog: 'AuditLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "user" | "product" | "contact" | "saleOrder" | "saleOrderLine" | "purchaseOrder" | "purchaseOrderLine" | "billOfMaterial" | "bOMLine" | "manufacturingOrder" | "auditLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      Contact: {
        payload: Prisma.$ContactPayload<ExtArgs>
        fields: Prisma.ContactFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ContactFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ContactFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload>
          }
          findFirst: {
            args: Prisma.ContactFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ContactFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload>
          }
          findMany: {
            args: Prisma.ContactFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload>[]
          }
          create: {
            args: Prisma.ContactCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload>
          }
          createMany: {
            args: Prisma.ContactCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ContactCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload>[]
          }
          delete: {
            args: Prisma.ContactDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload>
          }
          update: {
            args: Prisma.ContactUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload>
          }
          deleteMany: {
            args: Prisma.ContactDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ContactUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ContactUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContactPayload>
          }
          aggregate: {
            args: Prisma.ContactAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateContact>
          }
          groupBy: {
            args: Prisma.ContactGroupByArgs<ExtArgs>
            result: $Utils.Optional<ContactGroupByOutputType>[]
          }
          count: {
            args: Prisma.ContactCountArgs<ExtArgs>
            result: $Utils.Optional<ContactCountAggregateOutputType> | number
          }
        }
      }
      SaleOrder: {
        payload: Prisma.$SaleOrderPayload<ExtArgs>
        fields: Prisma.SaleOrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SaleOrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SaleOrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload>
          }
          findFirst: {
            args: Prisma.SaleOrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SaleOrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload>
          }
          findMany: {
            args: Prisma.SaleOrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload>[]
          }
          create: {
            args: Prisma.SaleOrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload>
          }
          createMany: {
            args: Prisma.SaleOrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SaleOrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload>[]
          }
          delete: {
            args: Prisma.SaleOrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload>
          }
          update: {
            args: Prisma.SaleOrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload>
          }
          deleteMany: {
            args: Prisma.SaleOrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SaleOrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SaleOrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderPayload>
          }
          aggregate: {
            args: Prisma.SaleOrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSaleOrder>
          }
          groupBy: {
            args: Prisma.SaleOrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<SaleOrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.SaleOrderCountArgs<ExtArgs>
            result: $Utils.Optional<SaleOrderCountAggregateOutputType> | number
          }
        }
      }
      SaleOrderLine: {
        payload: Prisma.$SaleOrderLinePayload<ExtArgs>
        fields: Prisma.SaleOrderLineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SaleOrderLineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SaleOrderLineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload>
          }
          findFirst: {
            args: Prisma.SaleOrderLineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SaleOrderLineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload>
          }
          findMany: {
            args: Prisma.SaleOrderLineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload>[]
          }
          create: {
            args: Prisma.SaleOrderLineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload>
          }
          createMany: {
            args: Prisma.SaleOrderLineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SaleOrderLineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload>[]
          }
          delete: {
            args: Prisma.SaleOrderLineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload>
          }
          update: {
            args: Prisma.SaleOrderLineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload>
          }
          deleteMany: {
            args: Prisma.SaleOrderLineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SaleOrderLineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SaleOrderLineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleOrderLinePayload>
          }
          aggregate: {
            args: Prisma.SaleOrderLineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSaleOrderLine>
          }
          groupBy: {
            args: Prisma.SaleOrderLineGroupByArgs<ExtArgs>
            result: $Utils.Optional<SaleOrderLineGroupByOutputType>[]
          }
          count: {
            args: Prisma.SaleOrderLineCountArgs<ExtArgs>
            result: $Utils.Optional<SaleOrderLineCountAggregateOutputType> | number
          }
        }
      }
      PurchaseOrder: {
        payload: Prisma.$PurchaseOrderPayload<ExtArgs>
        fields: Prisma.PurchaseOrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PurchaseOrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PurchaseOrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload>
          }
          findFirst: {
            args: Prisma.PurchaseOrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PurchaseOrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload>
          }
          findMany: {
            args: Prisma.PurchaseOrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload>[]
          }
          create: {
            args: Prisma.PurchaseOrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload>
          }
          createMany: {
            args: Prisma.PurchaseOrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PurchaseOrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload>[]
          }
          delete: {
            args: Prisma.PurchaseOrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload>
          }
          update: {
            args: Prisma.PurchaseOrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload>
          }
          deleteMany: {
            args: Prisma.PurchaseOrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PurchaseOrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PurchaseOrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderPayload>
          }
          aggregate: {
            args: Prisma.PurchaseOrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePurchaseOrder>
          }
          groupBy: {
            args: Prisma.PurchaseOrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<PurchaseOrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.PurchaseOrderCountArgs<ExtArgs>
            result: $Utils.Optional<PurchaseOrderCountAggregateOutputType> | number
          }
        }
      }
      PurchaseOrderLine: {
        payload: Prisma.$PurchaseOrderLinePayload<ExtArgs>
        fields: Prisma.PurchaseOrderLineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PurchaseOrderLineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PurchaseOrderLineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload>
          }
          findFirst: {
            args: Prisma.PurchaseOrderLineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PurchaseOrderLineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload>
          }
          findMany: {
            args: Prisma.PurchaseOrderLineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload>[]
          }
          create: {
            args: Prisma.PurchaseOrderLineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload>
          }
          createMany: {
            args: Prisma.PurchaseOrderLineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PurchaseOrderLineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload>[]
          }
          delete: {
            args: Prisma.PurchaseOrderLineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload>
          }
          update: {
            args: Prisma.PurchaseOrderLineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload>
          }
          deleteMany: {
            args: Prisma.PurchaseOrderLineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PurchaseOrderLineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PurchaseOrderLineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PurchaseOrderLinePayload>
          }
          aggregate: {
            args: Prisma.PurchaseOrderLineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePurchaseOrderLine>
          }
          groupBy: {
            args: Prisma.PurchaseOrderLineGroupByArgs<ExtArgs>
            result: $Utils.Optional<PurchaseOrderLineGroupByOutputType>[]
          }
          count: {
            args: Prisma.PurchaseOrderLineCountArgs<ExtArgs>
            result: $Utils.Optional<PurchaseOrderLineCountAggregateOutputType> | number
          }
        }
      }
      BillOfMaterial: {
        payload: Prisma.$BillOfMaterialPayload<ExtArgs>
        fields: Prisma.BillOfMaterialFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BillOfMaterialFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BillOfMaterialFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload>
          }
          findFirst: {
            args: Prisma.BillOfMaterialFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BillOfMaterialFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload>
          }
          findMany: {
            args: Prisma.BillOfMaterialFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload>[]
          }
          create: {
            args: Prisma.BillOfMaterialCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload>
          }
          createMany: {
            args: Prisma.BillOfMaterialCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BillOfMaterialCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload>[]
          }
          delete: {
            args: Prisma.BillOfMaterialDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload>
          }
          update: {
            args: Prisma.BillOfMaterialUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload>
          }
          deleteMany: {
            args: Prisma.BillOfMaterialDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BillOfMaterialUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BillOfMaterialUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillOfMaterialPayload>
          }
          aggregate: {
            args: Prisma.BillOfMaterialAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBillOfMaterial>
          }
          groupBy: {
            args: Prisma.BillOfMaterialGroupByArgs<ExtArgs>
            result: $Utils.Optional<BillOfMaterialGroupByOutputType>[]
          }
          count: {
            args: Prisma.BillOfMaterialCountArgs<ExtArgs>
            result: $Utils.Optional<BillOfMaterialCountAggregateOutputType> | number
          }
        }
      }
      BOMLine: {
        payload: Prisma.$BOMLinePayload<ExtArgs>
        fields: Prisma.BOMLineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BOMLineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BOMLineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload>
          }
          findFirst: {
            args: Prisma.BOMLineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BOMLineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload>
          }
          findMany: {
            args: Prisma.BOMLineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload>[]
          }
          create: {
            args: Prisma.BOMLineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload>
          }
          createMany: {
            args: Prisma.BOMLineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BOMLineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload>[]
          }
          delete: {
            args: Prisma.BOMLineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload>
          }
          update: {
            args: Prisma.BOMLineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload>
          }
          deleteMany: {
            args: Prisma.BOMLineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BOMLineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BOMLineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BOMLinePayload>
          }
          aggregate: {
            args: Prisma.BOMLineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBOMLine>
          }
          groupBy: {
            args: Prisma.BOMLineGroupByArgs<ExtArgs>
            result: $Utils.Optional<BOMLineGroupByOutputType>[]
          }
          count: {
            args: Prisma.BOMLineCountArgs<ExtArgs>
            result: $Utils.Optional<BOMLineCountAggregateOutputType> | number
          }
        }
      }
      ManufacturingOrder: {
        payload: Prisma.$ManufacturingOrderPayload<ExtArgs>
        fields: Prisma.ManufacturingOrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ManufacturingOrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ManufacturingOrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload>
          }
          findFirst: {
            args: Prisma.ManufacturingOrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ManufacturingOrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload>
          }
          findMany: {
            args: Prisma.ManufacturingOrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload>[]
          }
          create: {
            args: Prisma.ManufacturingOrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload>
          }
          createMany: {
            args: Prisma.ManufacturingOrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ManufacturingOrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload>[]
          }
          delete: {
            args: Prisma.ManufacturingOrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload>
          }
          update: {
            args: Prisma.ManufacturingOrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload>
          }
          deleteMany: {
            args: Prisma.ManufacturingOrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ManufacturingOrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ManufacturingOrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ManufacturingOrderPayload>
          }
          aggregate: {
            args: Prisma.ManufacturingOrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateManufacturingOrder>
          }
          groupBy: {
            args: Prisma.ManufacturingOrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<ManufacturingOrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.ManufacturingOrderCountArgs<ExtArgs>
            result: $Utils.Optional<ManufacturingOrderCountAggregateOutputType> | number
          }
        }
      }
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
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
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    assignedSaleOrders: number
    assignedPurchaseOrders: number
    assignedManufacturingOrders: number
    auditLogs: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignedSaleOrders?: boolean | UserCountOutputTypeCountAssignedSaleOrdersArgs
    assignedPurchaseOrders?: boolean | UserCountOutputTypeCountAssignedPurchaseOrdersArgs
    assignedManufacturingOrders?: boolean | UserCountOutputTypeCountAssignedManufacturingOrdersArgs
    auditLogs?: boolean | UserCountOutputTypeCountAuditLogsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAssignedSaleOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SaleOrderWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAssignedPurchaseOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PurchaseOrderWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAssignedManufacturingOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ManufacturingOrderWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
  }


  /**
   * Count Type ProductCountOutputType
   */

  export type ProductCountOutputType = {
    saleOrderLines: number
    purchaseOrderLines: number
    boms: number
    bomLines: number
    manufacturingOrders: number
  }

  export type ProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    saleOrderLines?: boolean | ProductCountOutputTypeCountSaleOrderLinesArgs
    purchaseOrderLines?: boolean | ProductCountOutputTypeCountPurchaseOrderLinesArgs
    boms?: boolean | ProductCountOutputTypeCountBomsArgs
    bomLines?: boolean | ProductCountOutputTypeCountBomLinesArgs
    manufacturingOrders?: boolean | ProductCountOutputTypeCountManufacturingOrdersArgs
  }

  // Custom InputTypes
  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCountOutputType
     */
    select?: ProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountSaleOrderLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SaleOrderLineWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountPurchaseOrderLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PurchaseOrderLineWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountBomsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BillOfMaterialWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountBomLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BOMLineWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountManufacturingOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ManufacturingOrderWhereInput
  }


  /**
   * Count Type ContactCountOutputType
   */

  export type ContactCountOutputType = {
    saleOrders: number
    purchaseOrders: number
  }

  export type ContactCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    saleOrders?: boolean | ContactCountOutputTypeCountSaleOrdersArgs
    purchaseOrders?: boolean | ContactCountOutputTypeCountPurchaseOrdersArgs
  }

  // Custom InputTypes
  /**
   * ContactCountOutputType without action
   */
  export type ContactCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContactCountOutputType
     */
    select?: ContactCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ContactCountOutputType without action
   */
  export type ContactCountOutputTypeCountSaleOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SaleOrderWhereInput
  }

  /**
   * ContactCountOutputType without action
   */
  export type ContactCountOutputTypeCountPurchaseOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PurchaseOrderWhereInput
  }


  /**
   * Count Type SaleOrderCountOutputType
   */

  export type SaleOrderCountOutputType = {
    lines: number
  }

  export type SaleOrderCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lines?: boolean | SaleOrderCountOutputTypeCountLinesArgs
  }

  // Custom InputTypes
  /**
   * SaleOrderCountOutputType without action
   */
  export type SaleOrderCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderCountOutputType
     */
    select?: SaleOrderCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SaleOrderCountOutputType without action
   */
  export type SaleOrderCountOutputTypeCountLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SaleOrderLineWhereInput
  }


  /**
   * Count Type PurchaseOrderCountOutputType
   */

  export type PurchaseOrderCountOutputType = {
    lines: number
  }

  export type PurchaseOrderCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lines?: boolean | PurchaseOrderCountOutputTypeCountLinesArgs
  }

  // Custom InputTypes
  /**
   * PurchaseOrderCountOutputType without action
   */
  export type PurchaseOrderCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderCountOutputType
     */
    select?: PurchaseOrderCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PurchaseOrderCountOutputType without action
   */
  export type PurchaseOrderCountOutputTypeCountLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PurchaseOrderLineWhereInput
  }


  /**
   * Count Type BillOfMaterialCountOutputType
   */

  export type BillOfMaterialCountOutputType = {
    lines: number
    manufacturingOrders: number
  }

  export type BillOfMaterialCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lines?: boolean | BillOfMaterialCountOutputTypeCountLinesArgs
    manufacturingOrders?: boolean | BillOfMaterialCountOutputTypeCountManufacturingOrdersArgs
  }

  // Custom InputTypes
  /**
   * BillOfMaterialCountOutputType without action
   */
  export type BillOfMaterialCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterialCountOutputType
     */
    select?: BillOfMaterialCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BillOfMaterialCountOutputType without action
   */
  export type BillOfMaterialCountOutputTypeCountLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BOMLineWhereInput
  }

  /**
   * BillOfMaterialCountOutputType without action
   */
  export type BillOfMaterialCountOutputTypeCountManufacturingOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ManufacturingOrderWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    loginId: string | null
    email: string | null
    password: string | null
    name: string | null
    role: $Enums.Role | null
    otpCode: string | null
    otpExpires: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    loginId: string | null
    email: string | null
    password: string | null
    name: string | null
    role: $Enums.Role | null
    otpCode: string | null
    otpExpires: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    loginId: number
    email: number
    password: number
    name: number
    role: number
    otpCode: number
    otpExpires: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    loginId?: true
    email?: true
    password?: true
    name?: true
    role?: true
    otpCode?: true
    otpExpires?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    loginId?: true
    email?: true
    password?: true
    name?: true
    role?: true
    otpCode?: true
    otpExpires?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    loginId?: true
    email?: true
    password?: true
    name?: true
    role?: true
    otpCode?: true
    otpExpires?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    loginId: string
    email: string
    password: string
    name: string
    role: $Enums.Role
    otpCode: string | null
    otpExpires: Date | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    loginId?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    otpCode?: boolean
    otpExpires?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    assignedSaleOrders?: boolean | User$assignedSaleOrdersArgs<ExtArgs>
    assignedPurchaseOrders?: boolean | User$assignedPurchaseOrdersArgs<ExtArgs>
    assignedManufacturingOrders?: boolean | User$assignedManufacturingOrdersArgs<ExtArgs>
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    loginId?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    otpCode?: boolean
    otpExpires?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    loginId?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    otpCode?: boolean
    otpExpires?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assignedSaleOrders?: boolean | User$assignedSaleOrdersArgs<ExtArgs>
    assignedPurchaseOrders?: boolean | User$assignedPurchaseOrdersArgs<ExtArgs>
    assignedManufacturingOrders?: boolean | User$assignedManufacturingOrdersArgs<ExtArgs>
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      assignedSaleOrders: Prisma.$SaleOrderPayload<ExtArgs>[]
      assignedPurchaseOrders: Prisma.$PurchaseOrderPayload<ExtArgs>[]
      assignedManufacturingOrders: Prisma.$ManufacturingOrderPayload<ExtArgs>[]
      auditLogs: Prisma.$AuditLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      loginId: string
      email: string
      password: string
      name: string
      role: $Enums.Role
      otpCode: string | null
      otpExpires: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    assignedSaleOrders<T extends User$assignedSaleOrdersArgs<ExtArgs> = {}>(args?: Subset<T, User$assignedSaleOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "findMany"> | Null>
    assignedPurchaseOrders<T extends User$assignedPurchaseOrdersArgs<ExtArgs> = {}>(args?: Subset<T, User$assignedPurchaseOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "findMany"> | Null>
    assignedManufacturingOrders<T extends User$assignedManufacturingOrdersArgs<ExtArgs> = {}>(args?: Subset<T, User$assignedManufacturingOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "findMany"> | Null>
    auditLogs<T extends User$auditLogsArgs<ExtArgs> = {}>(args?: Subset<T, User$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the User model
   */ 
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly loginId: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'Role'>
    readonly otpCode: FieldRef<"User", 'String'>
    readonly otpExpires: FieldRef<"User", 'DateTime'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
  }

  /**
   * User.assignedSaleOrders
   */
  export type User$assignedSaleOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    where?: SaleOrderWhereInput
    orderBy?: SaleOrderOrderByWithRelationInput | SaleOrderOrderByWithRelationInput[]
    cursor?: SaleOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SaleOrderScalarFieldEnum | SaleOrderScalarFieldEnum[]
  }

  /**
   * User.assignedPurchaseOrders
   */
  export type User$assignedPurchaseOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    where?: PurchaseOrderWhereInput
    orderBy?: PurchaseOrderOrderByWithRelationInput | PurchaseOrderOrderByWithRelationInput[]
    cursor?: PurchaseOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PurchaseOrderScalarFieldEnum | PurchaseOrderScalarFieldEnum[]
  }

  /**
   * User.assignedManufacturingOrders
   */
  export type User$assignedManufacturingOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    where?: ManufacturingOrderWhereInput
    orderBy?: ManufacturingOrderOrderByWithRelationInput | ManufacturingOrderOrderByWithRelationInput[]
    cursor?: ManufacturingOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ManufacturingOrderScalarFieldEnum | ManufacturingOrderScalarFieldEnum[]
  }

  /**
   * User.auditLogs
   */
  export type User$auditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    cursor?: AuditLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    id: number | null
    price: number | null
    onHandQty: number | null
    reservedQty: number | null
  }

  export type ProductSumAggregateOutputType = {
    id: number | null
    price: number | null
    onHandQty: number | null
    reservedQty: number | null
  }

  export type ProductMinAggregateOutputType = {
    id: number | null
    sku: string | null
    name: string | null
    description: string | null
    price: number | null
    procurementType: $Enums.ProcurementType | null
    onHandQty: number | null
    reservedQty: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductMaxAggregateOutputType = {
    id: number | null
    sku: string | null
    name: string | null
    description: string | null
    price: number | null
    procurementType: $Enums.ProcurementType | null
    onHandQty: number | null
    reservedQty: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    sku: number
    name: number
    description: number
    price: number
    procurementType: number
    onHandQty: number
    reservedQty: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    id?: true
    price?: true
    onHandQty?: true
    reservedQty?: true
  }

  export type ProductSumAggregateInputType = {
    id?: true
    price?: true
    onHandQty?: true
    reservedQty?: true
  }

  export type ProductMinAggregateInputType = {
    id?: true
    sku?: true
    name?: true
    description?: true
    price?: true
    procurementType?: true
    onHandQty?: true
    reservedQty?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    sku?: true
    name?: true
    description?: true
    price?: true
    procurementType?: true
    onHandQty?: true
    reservedQty?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    sku?: true
    name?: true
    description?: true
    price?: true
    procurementType?: true
    onHandQty?: true
    reservedQty?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: number
    sku: string
    name: string
    description: string | null
    price: number
    procurementType: $Enums.ProcurementType
    onHandQty: number
    reservedQty: number
    createdAt: Date
    updatedAt: Date
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sku?: boolean
    name?: boolean
    description?: boolean
    price?: boolean
    procurementType?: boolean
    onHandQty?: boolean
    reservedQty?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    saleOrderLines?: boolean | Product$saleOrderLinesArgs<ExtArgs>
    purchaseOrderLines?: boolean | Product$purchaseOrderLinesArgs<ExtArgs>
    boms?: boolean | Product$bomsArgs<ExtArgs>
    bomLines?: boolean | Product$bomLinesArgs<ExtArgs>
    manufacturingOrders?: boolean | Product$manufacturingOrdersArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sku?: boolean
    name?: boolean
    description?: boolean
    price?: boolean
    procurementType?: boolean
    onHandQty?: boolean
    reservedQty?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectScalar = {
    id?: boolean
    sku?: boolean
    name?: boolean
    description?: boolean
    price?: boolean
    procurementType?: boolean
    onHandQty?: boolean
    reservedQty?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    saleOrderLines?: boolean | Product$saleOrderLinesArgs<ExtArgs>
    purchaseOrderLines?: boolean | Product$purchaseOrderLinesArgs<ExtArgs>
    boms?: boolean | Product$bomsArgs<ExtArgs>
    bomLines?: boolean | Product$bomLinesArgs<ExtArgs>
    manufacturingOrders?: boolean | Product$manufacturingOrdersArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      saleOrderLines: Prisma.$SaleOrderLinePayload<ExtArgs>[]
      purchaseOrderLines: Prisma.$PurchaseOrderLinePayload<ExtArgs>[]
      boms: Prisma.$BillOfMaterialPayload<ExtArgs>[]
      bomLines: Prisma.$BOMLinePayload<ExtArgs>[]
      manufacturingOrders: Prisma.$ManufacturingOrderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      sku: string
      name: string
      description: string | null
      price: number
      procurementType: $Enums.ProcurementType
      onHandQty: number
      reservedQty: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productWithIdOnly = await prisma.product.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Products and returns the data saved in the database.
     * @param {ProductCreateManyAndReturnArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Products and only return the `id`
     * const productWithIdOnly = await prisma.product.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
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
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    saleOrderLines<T extends Product$saleOrderLinesArgs<ExtArgs> = {}>(args?: Subset<T, Product$saleOrderLinesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "findMany"> | Null>
    purchaseOrderLines<T extends Product$purchaseOrderLinesArgs<ExtArgs> = {}>(args?: Subset<T, Product$purchaseOrderLinesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "findMany"> | Null>
    boms<T extends Product$bomsArgs<ExtArgs> = {}>(args?: Subset<T, Product$bomsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "findMany"> | Null>
    bomLines<T extends Product$bomLinesArgs<ExtArgs> = {}>(args?: Subset<T, Product$bomLinesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "findMany"> | Null>
    manufacturingOrders<T extends Product$manufacturingOrdersArgs<ExtArgs> = {}>(args?: Subset<T, Product$manufacturingOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Product model
   */ 
  interface ProductFieldRefs {
    readonly id: FieldRef<"Product", 'Int'>
    readonly sku: FieldRef<"Product", 'String'>
    readonly name: FieldRef<"Product", 'String'>
    readonly description: FieldRef<"Product", 'String'>
    readonly price: FieldRef<"Product", 'Float'>
    readonly procurementType: FieldRef<"Product", 'ProcurementType'>
    readonly onHandQty: FieldRef<"Product", 'Int'>
    readonly reservedQty: FieldRef<"Product", 'Int'>
    readonly createdAt: FieldRef<"Product", 'DateTime'>
    readonly updatedAt: FieldRef<"Product", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product createManyAndReturn
   */
  export type ProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
  }

  /**
   * Product.saleOrderLines
   */
  export type Product$saleOrderLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    where?: SaleOrderLineWhereInput
    orderBy?: SaleOrderLineOrderByWithRelationInput | SaleOrderLineOrderByWithRelationInput[]
    cursor?: SaleOrderLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SaleOrderLineScalarFieldEnum | SaleOrderLineScalarFieldEnum[]
  }

  /**
   * Product.purchaseOrderLines
   */
  export type Product$purchaseOrderLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    where?: PurchaseOrderLineWhereInput
    orderBy?: PurchaseOrderLineOrderByWithRelationInput | PurchaseOrderLineOrderByWithRelationInput[]
    cursor?: PurchaseOrderLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PurchaseOrderLineScalarFieldEnum | PurchaseOrderLineScalarFieldEnum[]
  }

  /**
   * Product.boms
   */
  export type Product$bomsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    where?: BillOfMaterialWhereInput
    orderBy?: BillOfMaterialOrderByWithRelationInput | BillOfMaterialOrderByWithRelationInput[]
    cursor?: BillOfMaterialWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BillOfMaterialScalarFieldEnum | BillOfMaterialScalarFieldEnum[]
  }

  /**
   * Product.bomLines
   */
  export type Product$bomLinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    where?: BOMLineWhereInput
    orderBy?: BOMLineOrderByWithRelationInput | BOMLineOrderByWithRelationInput[]
    cursor?: BOMLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BOMLineScalarFieldEnum | BOMLineScalarFieldEnum[]
  }

  /**
   * Product.manufacturingOrders
   */
  export type Product$manufacturingOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    where?: ManufacturingOrderWhereInput
    orderBy?: ManufacturingOrderOrderByWithRelationInput | ManufacturingOrderOrderByWithRelationInput[]
    cursor?: ManufacturingOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ManufacturingOrderScalarFieldEnum | ManufacturingOrderScalarFieldEnum[]
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
  }


  /**
   * Model Contact
   */

  export type AggregateContact = {
    _count: ContactCountAggregateOutputType | null
    _avg: ContactAvgAggregateOutputType | null
    _sum: ContactSumAggregateOutputType | null
    _min: ContactMinAggregateOutputType | null
    _max: ContactMaxAggregateOutputType | null
  }

  export type ContactAvgAggregateOutputType = {
    id: number | null
  }

  export type ContactSumAggregateOutputType = {
    id: number | null
  }

  export type ContactMinAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    phone: string | null
    type: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContactMaxAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    phone: string | null
    type: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContactCountAggregateOutputType = {
    id: number
    name: number
    email: number
    phone: number
    type: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ContactAvgAggregateInputType = {
    id?: true
  }

  export type ContactSumAggregateInputType = {
    id?: true
  }

  export type ContactMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    phone?: true
    type?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContactMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    phone?: true
    type?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContactCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    phone?: true
    type?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ContactAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contact to aggregate.
     */
    where?: ContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contacts to fetch.
     */
    orderBy?: ContactOrderByWithRelationInput | ContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Contacts
    **/
    _count?: true | ContactCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ContactAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ContactSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ContactMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ContactMaxAggregateInputType
  }

  export type GetContactAggregateType<T extends ContactAggregateArgs> = {
        [P in keyof T & keyof AggregateContact]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateContact[P]>
      : GetScalarType<T[P], AggregateContact[P]>
  }




  export type ContactGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContactWhereInput
    orderBy?: ContactOrderByWithAggregationInput | ContactOrderByWithAggregationInput[]
    by: ContactScalarFieldEnum[] | ContactScalarFieldEnum
    having?: ContactScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ContactCountAggregateInputType | true
    _avg?: ContactAvgAggregateInputType
    _sum?: ContactSumAggregateInputType
    _min?: ContactMinAggregateInputType
    _max?: ContactMaxAggregateInputType
  }

  export type ContactGroupByOutputType = {
    id: number
    name: string
    email: string | null
    phone: string | null
    type: string
    createdAt: Date
    updatedAt: Date
    _count: ContactCountAggregateOutputType | null
    _avg: ContactAvgAggregateOutputType | null
    _sum: ContactSumAggregateOutputType | null
    _min: ContactMinAggregateOutputType | null
    _max: ContactMaxAggregateOutputType | null
  }

  type GetContactGroupByPayload<T extends ContactGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ContactGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ContactGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ContactGroupByOutputType[P]>
            : GetScalarType<T[P], ContactGroupByOutputType[P]>
        }
      >
    >


  export type ContactSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    saleOrders?: boolean | Contact$saleOrdersArgs<ExtArgs>
    purchaseOrders?: boolean | Contact$purchaseOrdersArgs<ExtArgs>
    _count?: boolean | ContactCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contact"]>

  export type ContactSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["contact"]>

  export type ContactSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ContactInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    saleOrders?: boolean | Contact$saleOrdersArgs<ExtArgs>
    purchaseOrders?: boolean | Contact$purchaseOrdersArgs<ExtArgs>
    _count?: boolean | ContactCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ContactIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ContactPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Contact"
    objects: {
      saleOrders: Prisma.$SaleOrderPayload<ExtArgs>[]
      purchaseOrders: Prisma.$PurchaseOrderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      email: string | null
      phone: string | null
      type: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["contact"]>
    composites: {}
  }

  type ContactGetPayload<S extends boolean | null | undefined | ContactDefaultArgs> = $Result.GetResult<Prisma.$ContactPayload, S>

  type ContactCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ContactFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ContactCountAggregateInputType | true
    }

  export interface ContactDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Contact'], meta: { name: 'Contact' } }
    /**
     * Find zero or one Contact that matches the filter.
     * @param {ContactFindUniqueArgs} args - Arguments to find a Contact
     * @example
     * // Get one Contact
     * const contact = await prisma.contact.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContactFindUniqueArgs>(args: SelectSubset<T, ContactFindUniqueArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Contact that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ContactFindUniqueOrThrowArgs} args - Arguments to find a Contact
     * @example
     * // Get one Contact
     * const contact = await prisma.contact.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContactFindUniqueOrThrowArgs>(args: SelectSubset<T, ContactFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Contact that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContactFindFirstArgs} args - Arguments to find a Contact
     * @example
     * // Get one Contact
     * const contact = await prisma.contact.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContactFindFirstArgs>(args?: SelectSubset<T, ContactFindFirstArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Contact that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContactFindFirstOrThrowArgs} args - Arguments to find a Contact
     * @example
     * // Get one Contact
     * const contact = await prisma.contact.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContactFindFirstOrThrowArgs>(args?: SelectSubset<T, ContactFindFirstOrThrowArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Contacts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContactFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Contacts
     * const contacts = await prisma.contact.findMany()
     * 
     * // Get first 10 Contacts
     * const contacts = await prisma.contact.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const contactWithIdOnly = await prisma.contact.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ContactFindManyArgs>(args?: SelectSubset<T, ContactFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Contact.
     * @param {ContactCreateArgs} args - Arguments to create a Contact.
     * @example
     * // Create one Contact
     * const Contact = await prisma.contact.create({
     *   data: {
     *     // ... data to create a Contact
     *   }
     * })
     * 
     */
    create<T extends ContactCreateArgs>(args: SelectSubset<T, ContactCreateArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Contacts.
     * @param {ContactCreateManyArgs} args - Arguments to create many Contacts.
     * @example
     * // Create many Contacts
     * const contact = await prisma.contact.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ContactCreateManyArgs>(args?: SelectSubset<T, ContactCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Contacts and returns the data saved in the database.
     * @param {ContactCreateManyAndReturnArgs} args - Arguments to create many Contacts.
     * @example
     * // Create many Contacts
     * const contact = await prisma.contact.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Contacts and only return the `id`
     * const contactWithIdOnly = await prisma.contact.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ContactCreateManyAndReturnArgs>(args?: SelectSubset<T, ContactCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Contact.
     * @param {ContactDeleteArgs} args - Arguments to delete one Contact.
     * @example
     * // Delete one Contact
     * const Contact = await prisma.contact.delete({
     *   where: {
     *     // ... filter to delete one Contact
     *   }
     * })
     * 
     */
    delete<T extends ContactDeleteArgs>(args: SelectSubset<T, ContactDeleteArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Contact.
     * @param {ContactUpdateArgs} args - Arguments to update one Contact.
     * @example
     * // Update one Contact
     * const contact = await prisma.contact.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ContactUpdateArgs>(args: SelectSubset<T, ContactUpdateArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Contacts.
     * @param {ContactDeleteManyArgs} args - Arguments to filter Contacts to delete.
     * @example
     * // Delete a few Contacts
     * const { count } = await prisma.contact.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ContactDeleteManyArgs>(args?: SelectSubset<T, ContactDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Contacts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContactUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Contacts
     * const contact = await prisma.contact.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ContactUpdateManyArgs>(args: SelectSubset<T, ContactUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Contact.
     * @param {ContactUpsertArgs} args - Arguments to update or create a Contact.
     * @example
     * // Update or create a Contact
     * const contact = await prisma.contact.upsert({
     *   create: {
     *     // ... data to create a Contact
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Contact we want to update
     *   }
     * })
     */
    upsert<T extends ContactUpsertArgs>(args: SelectSubset<T, ContactUpsertArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Contacts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContactCountArgs} args - Arguments to filter Contacts to count.
     * @example
     * // Count the number of Contacts
     * const count = await prisma.contact.count({
     *   where: {
     *     // ... the filter for the Contacts we want to count
     *   }
     * })
    **/
    count<T extends ContactCountArgs>(
      args?: Subset<T, ContactCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ContactCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Contact.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContactAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ContactAggregateArgs>(args: Subset<T, ContactAggregateArgs>): Prisma.PrismaPromise<GetContactAggregateType<T>>

    /**
     * Group by Contact.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContactGroupByArgs} args - Group by arguments.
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
      T extends ContactGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ContactGroupByArgs['orderBy'] }
        : { orderBy?: ContactGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ContactGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContactGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Contact model
   */
  readonly fields: ContactFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Contact.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ContactClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    saleOrders<T extends Contact$saleOrdersArgs<ExtArgs> = {}>(args?: Subset<T, Contact$saleOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "findMany"> | Null>
    purchaseOrders<T extends Contact$purchaseOrdersArgs<ExtArgs> = {}>(args?: Subset<T, Contact$purchaseOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Contact model
   */ 
  interface ContactFieldRefs {
    readonly id: FieldRef<"Contact", 'Int'>
    readonly name: FieldRef<"Contact", 'String'>
    readonly email: FieldRef<"Contact", 'String'>
    readonly phone: FieldRef<"Contact", 'String'>
    readonly type: FieldRef<"Contact", 'String'>
    readonly createdAt: FieldRef<"Contact", 'DateTime'>
    readonly updatedAt: FieldRef<"Contact", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Contact findUnique
   */
  export type ContactFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
    /**
     * Filter, which Contact to fetch.
     */
    where: ContactWhereUniqueInput
  }

  /**
   * Contact findUniqueOrThrow
   */
  export type ContactFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
    /**
     * Filter, which Contact to fetch.
     */
    where: ContactWhereUniqueInput
  }

  /**
   * Contact findFirst
   */
  export type ContactFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
    /**
     * Filter, which Contact to fetch.
     */
    where?: ContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contacts to fetch.
     */
    orderBy?: ContactOrderByWithRelationInput | ContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contacts.
     */
    cursor?: ContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contacts.
     */
    distinct?: ContactScalarFieldEnum | ContactScalarFieldEnum[]
  }

  /**
   * Contact findFirstOrThrow
   */
  export type ContactFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
    /**
     * Filter, which Contact to fetch.
     */
    where?: ContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contacts to fetch.
     */
    orderBy?: ContactOrderByWithRelationInput | ContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contacts.
     */
    cursor?: ContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contacts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contacts.
     */
    distinct?: ContactScalarFieldEnum | ContactScalarFieldEnum[]
  }

  /**
   * Contact findMany
   */
  export type ContactFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
    /**
     * Filter, which Contacts to fetch.
     */
    where?: ContactWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contacts to fetch.
     */
    orderBy?: ContactOrderByWithRelationInput | ContactOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Contacts.
     */
    cursor?: ContactWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contacts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contacts.
     */
    skip?: number
    distinct?: ContactScalarFieldEnum | ContactScalarFieldEnum[]
  }

  /**
   * Contact create
   */
  export type ContactCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
    /**
     * The data needed to create a Contact.
     */
    data: XOR<ContactCreateInput, ContactUncheckedCreateInput>
  }

  /**
   * Contact createMany
   */
  export type ContactCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Contacts.
     */
    data: ContactCreateManyInput | ContactCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Contact createManyAndReturn
   */
  export type ContactCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Contacts.
     */
    data: ContactCreateManyInput | ContactCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Contact update
   */
  export type ContactUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
    /**
     * The data needed to update a Contact.
     */
    data: XOR<ContactUpdateInput, ContactUncheckedUpdateInput>
    /**
     * Choose, which Contact to update.
     */
    where: ContactWhereUniqueInput
  }

  /**
   * Contact updateMany
   */
  export type ContactUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Contacts.
     */
    data: XOR<ContactUpdateManyMutationInput, ContactUncheckedUpdateManyInput>
    /**
     * Filter which Contacts to update
     */
    where?: ContactWhereInput
  }

  /**
   * Contact upsert
   */
  export type ContactUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
    /**
     * The filter to search for the Contact to update in case it exists.
     */
    where: ContactWhereUniqueInput
    /**
     * In case the Contact found by the `where` argument doesn't exist, create a new Contact with this data.
     */
    create: XOR<ContactCreateInput, ContactUncheckedCreateInput>
    /**
     * In case the Contact was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ContactUpdateInput, ContactUncheckedUpdateInput>
  }

  /**
   * Contact delete
   */
  export type ContactDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
    /**
     * Filter which Contact to delete.
     */
    where: ContactWhereUniqueInput
  }

  /**
   * Contact deleteMany
   */
  export type ContactDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contacts to delete
     */
    where?: ContactWhereInput
  }

  /**
   * Contact.saleOrders
   */
  export type Contact$saleOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    where?: SaleOrderWhereInput
    orderBy?: SaleOrderOrderByWithRelationInput | SaleOrderOrderByWithRelationInput[]
    cursor?: SaleOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SaleOrderScalarFieldEnum | SaleOrderScalarFieldEnum[]
  }

  /**
   * Contact.purchaseOrders
   */
  export type Contact$purchaseOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    where?: PurchaseOrderWhereInput
    orderBy?: PurchaseOrderOrderByWithRelationInput | PurchaseOrderOrderByWithRelationInput[]
    cursor?: PurchaseOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PurchaseOrderScalarFieldEnum | PurchaseOrderScalarFieldEnum[]
  }

  /**
   * Contact without action
   */
  export type ContactDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contact
     */
    select?: ContactSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContactInclude<ExtArgs> | null
  }


  /**
   * Model SaleOrder
   */

  export type AggregateSaleOrder = {
    _count: SaleOrderCountAggregateOutputType | null
    _avg: SaleOrderAvgAggregateOutputType | null
    _sum: SaleOrderSumAggregateOutputType | null
    _min: SaleOrderMinAggregateOutputType | null
    _max: SaleOrderMaxAggregateOutputType | null
  }

  export type SaleOrderAvgAggregateOutputType = {
    id: number | null
    contactId: number | null
    assignedUserId: number | null
  }

  export type SaleOrderSumAggregateOutputType = {
    id: number | null
    contactId: number | null
    assignedUserId: number | null
  }

  export type SaleOrderMinAggregateOutputType = {
    id: number | null
    reference: string | null
    contactId: number | null
    assignedUserId: number | null
    status: $Enums.SaleOrderStatus | null
    orderDate: Date | null
    deliveryDate: Date | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SaleOrderMaxAggregateOutputType = {
    id: number | null
    reference: string | null
    contactId: number | null
    assignedUserId: number | null
    status: $Enums.SaleOrderStatus | null
    orderDate: Date | null
    deliveryDate: Date | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SaleOrderCountAggregateOutputType = {
    id: number
    reference: number
    contactId: number
    assignedUserId: number
    status: number
    orderDate: number
    deliveryDate: number
    notes: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SaleOrderAvgAggregateInputType = {
    id?: true
    contactId?: true
    assignedUserId?: true
  }

  export type SaleOrderSumAggregateInputType = {
    id?: true
    contactId?: true
    assignedUserId?: true
  }

  export type SaleOrderMinAggregateInputType = {
    id?: true
    reference?: true
    contactId?: true
    assignedUserId?: true
    status?: true
    orderDate?: true
    deliveryDate?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SaleOrderMaxAggregateInputType = {
    id?: true
    reference?: true
    contactId?: true
    assignedUserId?: true
    status?: true
    orderDate?: true
    deliveryDate?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SaleOrderCountAggregateInputType = {
    id?: true
    reference?: true
    contactId?: true
    assignedUserId?: true
    status?: true
    orderDate?: true
    deliveryDate?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SaleOrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SaleOrder to aggregate.
     */
    where?: SaleOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleOrders to fetch.
     */
    orderBy?: SaleOrderOrderByWithRelationInput | SaleOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SaleOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SaleOrders
    **/
    _count?: true | SaleOrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SaleOrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SaleOrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SaleOrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SaleOrderMaxAggregateInputType
  }

  export type GetSaleOrderAggregateType<T extends SaleOrderAggregateArgs> = {
        [P in keyof T & keyof AggregateSaleOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSaleOrder[P]>
      : GetScalarType<T[P], AggregateSaleOrder[P]>
  }




  export type SaleOrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SaleOrderWhereInput
    orderBy?: SaleOrderOrderByWithAggregationInput | SaleOrderOrderByWithAggregationInput[]
    by: SaleOrderScalarFieldEnum[] | SaleOrderScalarFieldEnum
    having?: SaleOrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SaleOrderCountAggregateInputType | true
    _avg?: SaleOrderAvgAggregateInputType
    _sum?: SaleOrderSumAggregateInputType
    _min?: SaleOrderMinAggregateInputType
    _max?: SaleOrderMaxAggregateInputType
  }

  export type SaleOrderGroupByOutputType = {
    id: number
    reference: string
    contactId: number
    assignedUserId: number
    status: $Enums.SaleOrderStatus
    orderDate: Date
    deliveryDate: Date | null
    notes: string | null
    createdAt: Date
    updatedAt: Date
    _count: SaleOrderCountAggregateOutputType | null
    _avg: SaleOrderAvgAggregateOutputType | null
    _sum: SaleOrderSumAggregateOutputType | null
    _min: SaleOrderMinAggregateOutputType | null
    _max: SaleOrderMaxAggregateOutputType | null
  }

  type GetSaleOrderGroupByPayload<T extends SaleOrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SaleOrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SaleOrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SaleOrderGroupByOutputType[P]>
            : GetScalarType<T[P], SaleOrderGroupByOutputType[P]>
        }
      >
    >


  export type SaleOrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reference?: boolean
    contactId?: boolean
    assignedUserId?: boolean
    status?: boolean
    orderDate?: boolean
    deliveryDate?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contact?: boolean | ContactDefaultArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
    lines?: boolean | SaleOrder$linesArgs<ExtArgs>
    _count?: boolean | SaleOrderCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["saleOrder"]>

  export type SaleOrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reference?: boolean
    contactId?: boolean
    assignedUserId?: boolean
    status?: boolean
    orderDate?: boolean
    deliveryDate?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contact?: boolean | ContactDefaultArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["saleOrder"]>

  export type SaleOrderSelectScalar = {
    id?: boolean
    reference?: boolean
    contactId?: boolean
    assignedUserId?: boolean
    status?: boolean
    orderDate?: boolean
    deliveryDate?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SaleOrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contact?: boolean | ContactDefaultArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
    lines?: boolean | SaleOrder$linesArgs<ExtArgs>
    _count?: boolean | SaleOrderCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SaleOrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contact?: boolean | ContactDefaultArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SaleOrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SaleOrder"
    objects: {
      contact: Prisma.$ContactPayload<ExtArgs>
      assignedUser: Prisma.$UserPayload<ExtArgs>
      lines: Prisma.$SaleOrderLinePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      reference: string
      contactId: number
      assignedUserId: number
      status: $Enums.SaleOrderStatus
      orderDate: Date
      deliveryDate: Date | null
      notes: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["saleOrder"]>
    composites: {}
  }

  type SaleOrderGetPayload<S extends boolean | null | undefined | SaleOrderDefaultArgs> = $Result.GetResult<Prisma.$SaleOrderPayload, S>

  type SaleOrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SaleOrderFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SaleOrderCountAggregateInputType | true
    }

  export interface SaleOrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SaleOrder'], meta: { name: 'SaleOrder' } }
    /**
     * Find zero or one SaleOrder that matches the filter.
     * @param {SaleOrderFindUniqueArgs} args - Arguments to find a SaleOrder
     * @example
     * // Get one SaleOrder
     * const saleOrder = await prisma.saleOrder.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SaleOrderFindUniqueArgs>(args: SelectSubset<T, SaleOrderFindUniqueArgs<ExtArgs>>): Prisma__SaleOrderClient<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SaleOrder that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SaleOrderFindUniqueOrThrowArgs} args - Arguments to find a SaleOrder
     * @example
     * // Get one SaleOrder
     * const saleOrder = await prisma.saleOrder.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SaleOrderFindUniqueOrThrowArgs>(args: SelectSubset<T, SaleOrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SaleOrderClient<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SaleOrder that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderFindFirstArgs} args - Arguments to find a SaleOrder
     * @example
     * // Get one SaleOrder
     * const saleOrder = await prisma.saleOrder.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SaleOrderFindFirstArgs>(args?: SelectSubset<T, SaleOrderFindFirstArgs<ExtArgs>>): Prisma__SaleOrderClient<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SaleOrder that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderFindFirstOrThrowArgs} args - Arguments to find a SaleOrder
     * @example
     * // Get one SaleOrder
     * const saleOrder = await prisma.saleOrder.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SaleOrderFindFirstOrThrowArgs>(args?: SelectSubset<T, SaleOrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__SaleOrderClient<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SaleOrders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SaleOrders
     * const saleOrders = await prisma.saleOrder.findMany()
     * 
     * // Get first 10 SaleOrders
     * const saleOrders = await prisma.saleOrder.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const saleOrderWithIdOnly = await prisma.saleOrder.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SaleOrderFindManyArgs>(args?: SelectSubset<T, SaleOrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SaleOrder.
     * @param {SaleOrderCreateArgs} args - Arguments to create a SaleOrder.
     * @example
     * // Create one SaleOrder
     * const SaleOrder = await prisma.saleOrder.create({
     *   data: {
     *     // ... data to create a SaleOrder
     *   }
     * })
     * 
     */
    create<T extends SaleOrderCreateArgs>(args: SelectSubset<T, SaleOrderCreateArgs<ExtArgs>>): Prisma__SaleOrderClient<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SaleOrders.
     * @param {SaleOrderCreateManyArgs} args - Arguments to create many SaleOrders.
     * @example
     * // Create many SaleOrders
     * const saleOrder = await prisma.saleOrder.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SaleOrderCreateManyArgs>(args?: SelectSubset<T, SaleOrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SaleOrders and returns the data saved in the database.
     * @param {SaleOrderCreateManyAndReturnArgs} args - Arguments to create many SaleOrders.
     * @example
     * // Create many SaleOrders
     * const saleOrder = await prisma.saleOrder.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SaleOrders and only return the `id`
     * const saleOrderWithIdOnly = await prisma.saleOrder.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SaleOrderCreateManyAndReturnArgs>(args?: SelectSubset<T, SaleOrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SaleOrder.
     * @param {SaleOrderDeleteArgs} args - Arguments to delete one SaleOrder.
     * @example
     * // Delete one SaleOrder
     * const SaleOrder = await prisma.saleOrder.delete({
     *   where: {
     *     // ... filter to delete one SaleOrder
     *   }
     * })
     * 
     */
    delete<T extends SaleOrderDeleteArgs>(args: SelectSubset<T, SaleOrderDeleteArgs<ExtArgs>>): Prisma__SaleOrderClient<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SaleOrder.
     * @param {SaleOrderUpdateArgs} args - Arguments to update one SaleOrder.
     * @example
     * // Update one SaleOrder
     * const saleOrder = await prisma.saleOrder.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SaleOrderUpdateArgs>(args: SelectSubset<T, SaleOrderUpdateArgs<ExtArgs>>): Prisma__SaleOrderClient<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SaleOrders.
     * @param {SaleOrderDeleteManyArgs} args - Arguments to filter SaleOrders to delete.
     * @example
     * // Delete a few SaleOrders
     * const { count } = await prisma.saleOrder.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SaleOrderDeleteManyArgs>(args?: SelectSubset<T, SaleOrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SaleOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SaleOrders
     * const saleOrder = await prisma.saleOrder.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SaleOrderUpdateManyArgs>(args: SelectSubset<T, SaleOrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SaleOrder.
     * @param {SaleOrderUpsertArgs} args - Arguments to update or create a SaleOrder.
     * @example
     * // Update or create a SaleOrder
     * const saleOrder = await prisma.saleOrder.upsert({
     *   create: {
     *     // ... data to create a SaleOrder
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SaleOrder we want to update
     *   }
     * })
     */
    upsert<T extends SaleOrderUpsertArgs>(args: SelectSubset<T, SaleOrderUpsertArgs<ExtArgs>>): Prisma__SaleOrderClient<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SaleOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderCountArgs} args - Arguments to filter SaleOrders to count.
     * @example
     * // Count the number of SaleOrders
     * const count = await prisma.saleOrder.count({
     *   where: {
     *     // ... the filter for the SaleOrders we want to count
     *   }
     * })
    **/
    count<T extends SaleOrderCountArgs>(
      args?: Subset<T, SaleOrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SaleOrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SaleOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SaleOrderAggregateArgs>(args: Subset<T, SaleOrderAggregateArgs>): Prisma.PrismaPromise<GetSaleOrderAggregateType<T>>

    /**
     * Group by SaleOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderGroupByArgs} args - Group by arguments.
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
      T extends SaleOrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SaleOrderGroupByArgs['orderBy'] }
        : { orderBy?: SaleOrderGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SaleOrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSaleOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SaleOrder model
   */
  readonly fields: SaleOrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SaleOrder.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SaleOrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    contact<T extends ContactDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ContactDefaultArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    assignedUser<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    lines<T extends SaleOrder$linesArgs<ExtArgs> = {}>(args?: Subset<T, SaleOrder$linesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the SaleOrder model
   */ 
  interface SaleOrderFieldRefs {
    readonly id: FieldRef<"SaleOrder", 'Int'>
    readonly reference: FieldRef<"SaleOrder", 'String'>
    readonly contactId: FieldRef<"SaleOrder", 'Int'>
    readonly assignedUserId: FieldRef<"SaleOrder", 'Int'>
    readonly status: FieldRef<"SaleOrder", 'SaleOrderStatus'>
    readonly orderDate: FieldRef<"SaleOrder", 'DateTime'>
    readonly deliveryDate: FieldRef<"SaleOrder", 'DateTime'>
    readonly notes: FieldRef<"SaleOrder", 'String'>
    readonly createdAt: FieldRef<"SaleOrder", 'DateTime'>
    readonly updatedAt: FieldRef<"SaleOrder", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SaleOrder findUnique
   */
  export type SaleOrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrder to fetch.
     */
    where: SaleOrderWhereUniqueInput
  }

  /**
   * SaleOrder findUniqueOrThrow
   */
  export type SaleOrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrder to fetch.
     */
    where: SaleOrderWhereUniqueInput
  }

  /**
   * SaleOrder findFirst
   */
  export type SaleOrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrder to fetch.
     */
    where?: SaleOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleOrders to fetch.
     */
    orderBy?: SaleOrderOrderByWithRelationInput | SaleOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SaleOrders.
     */
    cursor?: SaleOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SaleOrders.
     */
    distinct?: SaleOrderScalarFieldEnum | SaleOrderScalarFieldEnum[]
  }

  /**
   * SaleOrder findFirstOrThrow
   */
  export type SaleOrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrder to fetch.
     */
    where?: SaleOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleOrders to fetch.
     */
    orderBy?: SaleOrderOrderByWithRelationInput | SaleOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SaleOrders.
     */
    cursor?: SaleOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SaleOrders.
     */
    distinct?: SaleOrderScalarFieldEnum | SaleOrderScalarFieldEnum[]
  }

  /**
   * SaleOrder findMany
   */
  export type SaleOrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrders to fetch.
     */
    where?: SaleOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleOrders to fetch.
     */
    orderBy?: SaleOrderOrderByWithRelationInput | SaleOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SaleOrders.
     */
    cursor?: SaleOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleOrders.
     */
    skip?: number
    distinct?: SaleOrderScalarFieldEnum | SaleOrderScalarFieldEnum[]
  }

  /**
   * SaleOrder create
   */
  export type SaleOrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    /**
     * The data needed to create a SaleOrder.
     */
    data: XOR<SaleOrderCreateInput, SaleOrderUncheckedCreateInput>
  }

  /**
   * SaleOrder createMany
   */
  export type SaleOrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SaleOrders.
     */
    data: SaleOrderCreateManyInput | SaleOrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SaleOrder createManyAndReturn
   */
  export type SaleOrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SaleOrders.
     */
    data: SaleOrderCreateManyInput | SaleOrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SaleOrder update
   */
  export type SaleOrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    /**
     * The data needed to update a SaleOrder.
     */
    data: XOR<SaleOrderUpdateInput, SaleOrderUncheckedUpdateInput>
    /**
     * Choose, which SaleOrder to update.
     */
    where: SaleOrderWhereUniqueInput
  }

  /**
   * SaleOrder updateMany
   */
  export type SaleOrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SaleOrders.
     */
    data: XOR<SaleOrderUpdateManyMutationInput, SaleOrderUncheckedUpdateManyInput>
    /**
     * Filter which SaleOrders to update
     */
    where?: SaleOrderWhereInput
  }

  /**
   * SaleOrder upsert
   */
  export type SaleOrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    /**
     * The filter to search for the SaleOrder to update in case it exists.
     */
    where: SaleOrderWhereUniqueInput
    /**
     * In case the SaleOrder found by the `where` argument doesn't exist, create a new SaleOrder with this data.
     */
    create: XOR<SaleOrderCreateInput, SaleOrderUncheckedCreateInput>
    /**
     * In case the SaleOrder was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SaleOrderUpdateInput, SaleOrderUncheckedUpdateInput>
  }

  /**
   * SaleOrder delete
   */
  export type SaleOrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
    /**
     * Filter which SaleOrder to delete.
     */
    where: SaleOrderWhereUniqueInput
  }

  /**
   * SaleOrder deleteMany
   */
  export type SaleOrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SaleOrders to delete
     */
    where?: SaleOrderWhereInput
  }

  /**
   * SaleOrder.lines
   */
  export type SaleOrder$linesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    where?: SaleOrderLineWhereInput
    orderBy?: SaleOrderLineOrderByWithRelationInput | SaleOrderLineOrderByWithRelationInput[]
    cursor?: SaleOrderLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SaleOrderLineScalarFieldEnum | SaleOrderLineScalarFieldEnum[]
  }

  /**
   * SaleOrder without action
   */
  export type SaleOrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrder
     */
    select?: SaleOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderInclude<ExtArgs> | null
  }


  /**
   * Model SaleOrderLine
   */

  export type AggregateSaleOrderLine = {
    _count: SaleOrderLineCountAggregateOutputType | null
    _avg: SaleOrderLineAvgAggregateOutputType | null
    _sum: SaleOrderLineSumAggregateOutputType | null
    _min: SaleOrderLineMinAggregateOutputType | null
    _max: SaleOrderLineMaxAggregateOutputType | null
  }

  export type SaleOrderLineAvgAggregateOutputType = {
    id: number | null
    saleOrderId: number | null
    productId: number | null
    quantity: number | null
    deliveredQty: number | null
    unitPrice: number | null
  }

  export type SaleOrderLineSumAggregateOutputType = {
    id: number | null
    saleOrderId: number | null
    productId: number | null
    quantity: number | null
    deliveredQty: number | null
    unitPrice: number | null
  }

  export type SaleOrderLineMinAggregateOutputType = {
    id: number | null
    saleOrderId: number | null
    productId: number | null
    quantity: number | null
    deliveredQty: number | null
    unitPrice: number | null
  }

  export type SaleOrderLineMaxAggregateOutputType = {
    id: number | null
    saleOrderId: number | null
    productId: number | null
    quantity: number | null
    deliveredQty: number | null
    unitPrice: number | null
  }

  export type SaleOrderLineCountAggregateOutputType = {
    id: number
    saleOrderId: number
    productId: number
    quantity: number
    deliveredQty: number
    unitPrice: number
    _all: number
  }


  export type SaleOrderLineAvgAggregateInputType = {
    id?: true
    saleOrderId?: true
    productId?: true
    quantity?: true
    deliveredQty?: true
    unitPrice?: true
  }

  export type SaleOrderLineSumAggregateInputType = {
    id?: true
    saleOrderId?: true
    productId?: true
    quantity?: true
    deliveredQty?: true
    unitPrice?: true
  }

  export type SaleOrderLineMinAggregateInputType = {
    id?: true
    saleOrderId?: true
    productId?: true
    quantity?: true
    deliveredQty?: true
    unitPrice?: true
  }

  export type SaleOrderLineMaxAggregateInputType = {
    id?: true
    saleOrderId?: true
    productId?: true
    quantity?: true
    deliveredQty?: true
    unitPrice?: true
  }

  export type SaleOrderLineCountAggregateInputType = {
    id?: true
    saleOrderId?: true
    productId?: true
    quantity?: true
    deliveredQty?: true
    unitPrice?: true
    _all?: true
  }

  export type SaleOrderLineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SaleOrderLine to aggregate.
     */
    where?: SaleOrderLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleOrderLines to fetch.
     */
    orderBy?: SaleOrderLineOrderByWithRelationInput | SaleOrderLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SaleOrderLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleOrderLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleOrderLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SaleOrderLines
    **/
    _count?: true | SaleOrderLineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SaleOrderLineAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SaleOrderLineSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SaleOrderLineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SaleOrderLineMaxAggregateInputType
  }

  export type GetSaleOrderLineAggregateType<T extends SaleOrderLineAggregateArgs> = {
        [P in keyof T & keyof AggregateSaleOrderLine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSaleOrderLine[P]>
      : GetScalarType<T[P], AggregateSaleOrderLine[P]>
  }




  export type SaleOrderLineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SaleOrderLineWhereInput
    orderBy?: SaleOrderLineOrderByWithAggregationInput | SaleOrderLineOrderByWithAggregationInput[]
    by: SaleOrderLineScalarFieldEnum[] | SaleOrderLineScalarFieldEnum
    having?: SaleOrderLineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SaleOrderLineCountAggregateInputType | true
    _avg?: SaleOrderLineAvgAggregateInputType
    _sum?: SaleOrderLineSumAggregateInputType
    _min?: SaleOrderLineMinAggregateInputType
    _max?: SaleOrderLineMaxAggregateInputType
  }

  export type SaleOrderLineGroupByOutputType = {
    id: number
    saleOrderId: number
    productId: number
    quantity: number
    deliveredQty: number
    unitPrice: number
    _count: SaleOrderLineCountAggregateOutputType | null
    _avg: SaleOrderLineAvgAggregateOutputType | null
    _sum: SaleOrderLineSumAggregateOutputType | null
    _min: SaleOrderLineMinAggregateOutputType | null
    _max: SaleOrderLineMaxAggregateOutputType | null
  }

  type GetSaleOrderLineGroupByPayload<T extends SaleOrderLineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SaleOrderLineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SaleOrderLineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SaleOrderLineGroupByOutputType[P]>
            : GetScalarType<T[P], SaleOrderLineGroupByOutputType[P]>
        }
      >
    >


  export type SaleOrderLineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    saleOrderId?: boolean
    productId?: boolean
    quantity?: boolean
    deliveredQty?: boolean
    unitPrice?: boolean
    saleOrder?: boolean | SaleOrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["saleOrderLine"]>

  export type SaleOrderLineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    saleOrderId?: boolean
    productId?: boolean
    quantity?: boolean
    deliveredQty?: boolean
    unitPrice?: boolean
    saleOrder?: boolean | SaleOrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["saleOrderLine"]>

  export type SaleOrderLineSelectScalar = {
    id?: boolean
    saleOrderId?: boolean
    productId?: boolean
    quantity?: boolean
    deliveredQty?: boolean
    unitPrice?: boolean
  }

  export type SaleOrderLineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    saleOrder?: boolean | SaleOrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type SaleOrderLineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    saleOrder?: boolean | SaleOrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $SaleOrderLinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SaleOrderLine"
    objects: {
      saleOrder: Prisma.$SaleOrderPayload<ExtArgs>
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      saleOrderId: number
      productId: number
      quantity: number
      deliveredQty: number
      unitPrice: number
    }, ExtArgs["result"]["saleOrderLine"]>
    composites: {}
  }

  type SaleOrderLineGetPayload<S extends boolean | null | undefined | SaleOrderLineDefaultArgs> = $Result.GetResult<Prisma.$SaleOrderLinePayload, S>

  type SaleOrderLineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SaleOrderLineFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SaleOrderLineCountAggregateInputType | true
    }

  export interface SaleOrderLineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SaleOrderLine'], meta: { name: 'SaleOrderLine' } }
    /**
     * Find zero or one SaleOrderLine that matches the filter.
     * @param {SaleOrderLineFindUniqueArgs} args - Arguments to find a SaleOrderLine
     * @example
     * // Get one SaleOrderLine
     * const saleOrderLine = await prisma.saleOrderLine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SaleOrderLineFindUniqueArgs>(args: SelectSubset<T, SaleOrderLineFindUniqueArgs<ExtArgs>>): Prisma__SaleOrderLineClient<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SaleOrderLine that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SaleOrderLineFindUniqueOrThrowArgs} args - Arguments to find a SaleOrderLine
     * @example
     * // Get one SaleOrderLine
     * const saleOrderLine = await prisma.saleOrderLine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SaleOrderLineFindUniqueOrThrowArgs>(args: SelectSubset<T, SaleOrderLineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SaleOrderLineClient<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SaleOrderLine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderLineFindFirstArgs} args - Arguments to find a SaleOrderLine
     * @example
     * // Get one SaleOrderLine
     * const saleOrderLine = await prisma.saleOrderLine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SaleOrderLineFindFirstArgs>(args?: SelectSubset<T, SaleOrderLineFindFirstArgs<ExtArgs>>): Prisma__SaleOrderLineClient<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SaleOrderLine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderLineFindFirstOrThrowArgs} args - Arguments to find a SaleOrderLine
     * @example
     * // Get one SaleOrderLine
     * const saleOrderLine = await prisma.saleOrderLine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SaleOrderLineFindFirstOrThrowArgs>(args?: SelectSubset<T, SaleOrderLineFindFirstOrThrowArgs<ExtArgs>>): Prisma__SaleOrderLineClient<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SaleOrderLines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderLineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SaleOrderLines
     * const saleOrderLines = await prisma.saleOrderLine.findMany()
     * 
     * // Get first 10 SaleOrderLines
     * const saleOrderLines = await prisma.saleOrderLine.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const saleOrderLineWithIdOnly = await prisma.saleOrderLine.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SaleOrderLineFindManyArgs>(args?: SelectSubset<T, SaleOrderLineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SaleOrderLine.
     * @param {SaleOrderLineCreateArgs} args - Arguments to create a SaleOrderLine.
     * @example
     * // Create one SaleOrderLine
     * const SaleOrderLine = await prisma.saleOrderLine.create({
     *   data: {
     *     // ... data to create a SaleOrderLine
     *   }
     * })
     * 
     */
    create<T extends SaleOrderLineCreateArgs>(args: SelectSubset<T, SaleOrderLineCreateArgs<ExtArgs>>): Prisma__SaleOrderLineClient<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SaleOrderLines.
     * @param {SaleOrderLineCreateManyArgs} args - Arguments to create many SaleOrderLines.
     * @example
     * // Create many SaleOrderLines
     * const saleOrderLine = await prisma.saleOrderLine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SaleOrderLineCreateManyArgs>(args?: SelectSubset<T, SaleOrderLineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SaleOrderLines and returns the data saved in the database.
     * @param {SaleOrderLineCreateManyAndReturnArgs} args - Arguments to create many SaleOrderLines.
     * @example
     * // Create many SaleOrderLines
     * const saleOrderLine = await prisma.saleOrderLine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SaleOrderLines and only return the `id`
     * const saleOrderLineWithIdOnly = await prisma.saleOrderLine.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SaleOrderLineCreateManyAndReturnArgs>(args?: SelectSubset<T, SaleOrderLineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SaleOrderLine.
     * @param {SaleOrderLineDeleteArgs} args - Arguments to delete one SaleOrderLine.
     * @example
     * // Delete one SaleOrderLine
     * const SaleOrderLine = await prisma.saleOrderLine.delete({
     *   where: {
     *     // ... filter to delete one SaleOrderLine
     *   }
     * })
     * 
     */
    delete<T extends SaleOrderLineDeleteArgs>(args: SelectSubset<T, SaleOrderLineDeleteArgs<ExtArgs>>): Prisma__SaleOrderLineClient<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SaleOrderLine.
     * @param {SaleOrderLineUpdateArgs} args - Arguments to update one SaleOrderLine.
     * @example
     * // Update one SaleOrderLine
     * const saleOrderLine = await prisma.saleOrderLine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SaleOrderLineUpdateArgs>(args: SelectSubset<T, SaleOrderLineUpdateArgs<ExtArgs>>): Prisma__SaleOrderLineClient<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SaleOrderLines.
     * @param {SaleOrderLineDeleteManyArgs} args - Arguments to filter SaleOrderLines to delete.
     * @example
     * // Delete a few SaleOrderLines
     * const { count } = await prisma.saleOrderLine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SaleOrderLineDeleteManyArgs>(args?: SelectSubset<T, SaleOrderLineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SaleOrderLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderLineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SaleOrderLines
     * const saleOrderLine = await prisma.saleOrderLine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SaleOrderLineUpdateManyArgs>(args: SelectSubset<T, SaleOrderLineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SaleOrderLine.
     * @param {SaleOrderLineUpsertArgs} args - Arguments to update or create a SaleOrderLine.
     * @example
     * // Update or create a SaleOrderLine
     * const saleOrderLine = await prisma.saleOrderLine.upsert({
     *   create: {
     *     // ... data to create a SaleOrderLine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SaleOrderLine we want to update
     *   }
     * })
     */
    upsert<T extends SaleOrderLineUpsertArgs>(args: SelectSubset<T, SaleOrderLineUpsertArgs<ExtArgs>>): Prisma__SaleOrderLineClient<$Result.GetResult<Prisma.$SaleOrderLinePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SaleOrderLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderLineCountArgs} args - Arguments to filter SaleOrderLines to count.
     * @example
     * // Count the number of SaleOrderLines
     * const count = await prisma.saleOrderLine.count({
     *   where: {
     *     // ... the filter for the SaleOrderLines we want to count
     *   }
     * })
    **/
    count<T extends SaleOrderLineCountArgs>(
      args?: Subset<T, SaleOrderLineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SaleOrderLineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SaleOrderLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderLineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SaleOrderLineAggregateArgs>(args: Subset<T, SaleOrderLineAggregateArgs>): Prisma.PrismaPromise<GetSaleOrderLineAggregateType<T>>

    /**
     * Group by SaleOrderLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleOrderLineGroupByArgs} args - Group by arguments.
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
      T extends SaleOrderLineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SaleOrderLineGroupByArgs['orderBy'] }
        : { orderBy?: SaleOrderLineGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SaleOrderLineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSaleOrderLineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SaleOrderLine model
   */
  readonly fields: SaleOrderLineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SaleOrderLine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SaleOrderLineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    saleOrder<T extends SaleOrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SaleOrderDefaultArgs<ExtArgs>>): Prisma__SaleOrderClient<$Result.GetResult<Prisma.$SaleOrderPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the SaleOrderLine model
   */ 
  interface SaleOrderLineFieldRefs {
    readonly id: FieldRef<"SaleOrderLine", 'Int'>
    readonly saleOrderId: FieldRef<"SaleOrderLine", 'Int'>
    readonly productId: FieldRef<"SaleOrderLine", 'Int'>
    readonly quantity: FieldRef<"SaleOrderLine", 'Int'>
    readonly deliveredQty: FieldRef<"SaleOrderLine", 'Int'>
    readonly unitPrice: FieldRef<"SaleOrderLine", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * SaleOrderLine findUnique
   */
  export type SaleOrderLineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrderLine to fetch.
     */
    where: SaleOrderLineWhereUniqueInput
  }

  /**
   * SaleOrderLine findUniqueOrThrow
   */
  export type SaleOrderLineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrderLine to fetch.
     */
    where: SaleOrderLineWhereUniqueInput
  }

  /**
   * SaleOrderLine findFirst
   */
  export type SaleOrderLineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrderLine to fetch.
     */
    where?: SaleOrderLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleOrderLines to fetch.
     */
    orderBy?: SaleOrderLineOrderByWithRelationInput | SaleOrderLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SaleOrderLines.
     */
    cursor?: SaleOrderLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleOrderLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleOrderLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SaleOrderLines.
     */
    distinct?: SaleOrderLineScalarFieldEnum | SaleOrderLineScalarFieldEnum[]
  }

  /**
   * SaleOrderLine findFirstOrThrow
   */
  export type SaleOrderLineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrderLine to fetch.
     */
    where?: SaleOrderLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleOrderLines to fetch.
     */
    orderBy?: SaleOrderLineOrderByWithRelationInput | SaleOrderLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SaleOrderLines.
     */
    cursor?: SaleOrderLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleOrderLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleOrderLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SaleOrderLines.
     */
    distinct?: SaleOrderLineScalarFieldEnum | SaleOrderLineScalarFieldEnum[]
  }

  /**
   * SaleOrderLine findMany
   */
  export type SaleOrderLineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which SaleOrderLines to fetch.
     */
    where?: SaleOrderLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleOrderLines to fetch.
     */
    orderBy?: SaleOrderLineOrderByWithRelationInput | SaleOrderLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SaleOrderLines.
     */
    cursor?: SaleOrderLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleOrderLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleOrderLines.
     */
    skip?: number
    distinct?: SaleOrderLineScalarFieldEnum | SaleOrderLineScalarFieldEnum[]
  }

  /**
   * SaleOrderLine create
   */
  export type SaleOrderLineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    /**
     * The data needed to create a SaleOrderLine.
     */
    data: XOR<SaleOrderLineCreateInput, SaleOrderLineUncheckedCreateInput>
  }

  /**
   * SaleOrderLine createMany
   */
  export type SaleOrderLineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SaleOrderLines.
     */
    data: SaleOrderLineCreateManyInput | SaleOrderLineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SaleOrderLine createManyAndReturn
   */
  export type SaleOrderLineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SaleOrderLines.
     */
    data: SaleOrderLineCreateManyInput | SaleOrderLineCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SaleOrderLine update
   */
  export type SaleOrderLineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    /**
     * The data needed to update a SaleOrderLine.
     */
    data: XOR<SaleOrderLineUpdateInput, SaleOrderLineUncheckedUpdateInput>
    /**
     * Choose, which SaleOrderLine to update.
     */
    where: SaleOrderLineWhereUniqueInput
  }

  /**
   * SaleOrderLine updateMany
   */
  export type SaleOrderLineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SaleOrderLines.
     */
    data: XOR<SaleOrderLineUpdateManyMutationInput, SaleOrderLineUncheckedUpdateManyInput>
    /**
     * Filter which SaleOrderLines to update
     */
    where?: SaleOrderLineWhereInput
  }

  /**
   * SaleOrderLine upsert
   */
  export type SaleOrderLineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    /**
     * The filter to search for the SaleOrderLine to update in case it exists.
     */
    where: SaleOrderLineWhereUniqueInput
    /**
     * In case the SaleOrderLine found by the `where` argument doesn't exist, create a new SaleOrderLine with this data.
     */
    create: XOR<SaleOrderLineCreateInput, SaleOrderLineUncheckedCreateInput>
    /**
     * In case the SaleOrderLine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SaleOrderLineUpdateInput, SaleOrderLineUncheckedUpdateInput>
  }

  /**
   * SaleOrderLine delete
   */
  export type SaleOrderLineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
    /**
     * Filter which SaleOrderLine to delete.
     */
    where: SaleOrderLineWhereUniqueInput
  }

  /**
   * SaleOrderLine deleteMany
   */
  export type SaleOrderLineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SaleOrderLines to delete
     */
    where?: SaleOrderLineWhereInput
  }

  /**
   * SaleOrderLine without action
   */
  export type SaleOrderLineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleOrderLine
     */
    select?: SaleOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleOrderLineInclude<ExtArgs> | null
  }


  /**
   * Model PurchaseOrder
   */

  export type AggregatePurchaseOrder = {
    _count: PurchaseOrderCountAggregateOutputType | null
    _avg: PurchaseOrderAvgAggregateOutputType | null
    _sum: PurchaseOrderSumAggregateOutputType | null
    _min: PurchaseOrderMinAggregateOutputType | null
    _max: PurchaseOrderMaxAggregateOutputType | null
  }

  export type PurchaseOrderAvgAggregateOutputType = {
    id: number | null
    contactId: number | null
    assignedUserId: number | null
  }

  export type PurchaseOrderSumAggregateOutputType = {
    id: number | null
    contactId: number | null
    assignedUserId: number | null
  }

  export type PurchaseOrderMinAggregateOutputType = {
    id: number | null
    reference: string | null
    contactId: number | null
    assignedUserId: number | null
    status: $Enums.PurchaseOrderStatus | null
    orderDate: Date | null
    receiveDate: Date | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PurchaseOrderMaxAggregateOutputType = {
    id: number | null
    reference: string | null
    contactId: number | null
    assignedUserId: number | null
    status: $Enums.PurchaseOrderStatus | null
    orderDate: Date | null
    receiveDate: Date | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PurchaseOrderCountAggregateOutputType = {
    id: number
    reference: number
    contactId: number
    assignedUserId: number
    status: number
    orderDate: number
    receiveDate: number
    notes: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PurchaseOrderAvgAggregateInputType = {
    id?: true
    contactId?: true
    assignedUserId?: true
  }

  export type PurchaseOrderSumAggregateInputType = {
    id?: true
    contactId?: true
    assignedUserId?: true
  }

  export type PurchaseOrderMinAggregateInputType = {
    id?: true
    reference?: true
    contactId?: true
    assignedUserId?: true
    status?: true
    orderDate?: true
    receiveDate?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PurchaseOrderMaxAggregateInputType = {
    id?: true
    reference?: true
    contactId?: true
    assignedUserId?: true
    status?: true
    orderDate?: true
    receiveDate?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PurchaseOrderCountAggregateInputType = {
    id?: true
    reference?: true
    contactId?: true
    assignedUserId?: true
    status?: true
    orderDate?: true
    receiveDate?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PurchaseOrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PurchaseOrder to aggregate.
     */
    where?: PurchaseOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PurchaseOrders to fetch.
     */
    orderBy?: PurchaseOrderOrderByWithRelationInput | PurchaseOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PurchaseOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PurchaseOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PurchaseOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PurchaseOrders
    **/
    _count?: true | PurchaseOrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PurchaseOrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PurchaseOrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PurchaseOrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PurchaseOrderMaxAggregateInputType
  }

  export type GetPurchaseOrderAggregateType<T extends PurchaseOrderAggregateArgs> = {
        [P in keyof T & keyof AggregatePurchaseOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePurchaseOrder[P]>
      : GetScalarType<T[P], AggregatePurchaseOrder[P]>
  }




  export type PurchaseOrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PurchaseOrderWhereInput
    orderBy?: PurchaseOrderOrderByWithAggregationInput | PurchaseOrderOrderByWithAggregationInput[]
    by: PurchaseOrderScalarFieldEnum[] | PurchaseOrderScalarFieldEnum
    having?: PurchaseOrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PurchaseOrderCountAggregateInputType | true
    _avg?: PurchaseOrderAvgAggregateInputType
    _sum?: PurchaseOrderSumAggregateInputType
    _min?: PurchaseOrderMinAggregateInputType
    _max?: PurchaseOrderMaxAggregateInputType
  }

  export type PurchaseOrderGroupByOutputType = {
    id: number
    reference: string
    contactId: number
    assignedUserId: number
    status: $Enums.PurchaseOrderStatus
    orderDate: Date
    receiveDate: Date | null
    notes: string | null
    createdAt: Date
    updatedAt: Date
    _count: PurchaseOrderCountAggregateOutputType | null
    _avg: PurchaseOrderAvgAggregateOutputType | null
    _sum: PurchaseOrderSumAggregateOutputType | null
    _min: PurchaseOrderMinAggregateOutputType | null
    _max: PurchaseOrderMaxAggregateOutputType | null
  }

  type GetPurchaseOrderGroupByPayload<T extends PurchaseOrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PurchaseOrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PurchaseOrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PurchaseOrderGroupByOutputType[P]>
            : GetScalarType<T[P], PurchaseOrderGroupByOutputType[P]>
        }
      >
    >


  export type PurchaseOrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reference?: boolean
    contactId?: boolean
    assignedUserId?: boolean
    status?: boolean
    orderDate?: boolean
    receiveDate?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contact?: boolean | ContactDefaultArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
    lines?: boolean | PurchaseOrder$linesArgs<ExtArgs>
    _count?: boolean | PurchaseOrderCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["purchaseOrder"]>

  export type PurchaseOrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reference?: boolean
    contactId?: boolean
    assignedUserId?: boolean
    status?: boolean
    orderDate?: boolean
    receiveDate?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contact?: boolean | ContactDefaultArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["purchaseOrder"]>

  export type PurchaseOrderSelectScalar = {
    id?: boolean
    reference?: boolean
    contactId?: boolean
    assignedUserId?: boolean
    status?: boolean
    orderDate?: boolean
    receiveDate?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PurchaseOrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contact?: boolean | ContactDefaultArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
    lines?: boolean | PurchaseOrder$linesArgs<ExtArgs>
    _count?: boolean | PurchaseOrderCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PurchaseOrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contact?: boolean | ContactDefaultArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $PurchaseOrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PurchaseOrder"
    objects: {
      contact: Prisma.$ContactPayload<ExtArgs>
      assignedUser: Prisma.$UserPayload<ExtArgs>
      lines: Prisma.$PurchaseOrderLinePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      reference: string
      contactId: number
      assignedUserId: number
      status: $Enums.PurchaseOrderStatus
      orderDate: Date
      receiveDate: Date | null
      notes: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["purchaseOrder"]>
    composites: {}
  }

  type PurchaseOrderGetPayload<S extends boolean | null | undefined | PurchaseOrderDefaultArgs> = $Result.GetResult<Prisma.$PurchaseOrderPayload, S>

  type PurchaseOrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PurchaseOrderFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PurchaseOrderCountAggregateInputType | true
    }

  export interface PurchaseOrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PurchaseOrder'], meta: { name: 'PurchaseOrder' } }
    /**
     * Find zero or one PurchaseOrder that matches the filter.
     * @param {PurchaseOrderFindUniqueArgs} args - Arguments to find a PurchaseOrder
     * @example
     * // Get one PurchaseOrder
     * const purchaseOrder = await prisma.purchaseOrder.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PurchaseOrderFindUniqueArgs>(args: SelectSubset<T, PurchaseOrderFindUniqueArgs<ExtArgs>>): Prisma__PurchaseOrderClient<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PurchaseOrder that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PurchaseOrderFindUniqueOrThrowArgs} args - Arguments to find a PurchaseOrder
     * @example
     * // Get one PurchaseOrder
     * const purchaseOrder = await prisma.purchaseOrder.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PurchaseOrderFindUniqueOrThrowArgs>(args: SelectSubset<T, PurchaseOrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PurchaseOrderClient<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PurchaseOrder that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderFindFirstArgs} args - Arguments to find a PurchaseOrder
     * @example
     * // Get one PurchaseOrder
     * const purchaseOrder = await prisma.purchaseOrder.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PurchaseOrderFindFirstArgs>(args?: SelectSubset<T, PurchaseOrderFindFirstArgs<ExtArgs>>): Prisma__PurchaseOrderClient<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PurchaseOrder that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderFindFirstOrThrowArgs} args - Arguments to find a PurchaseOrder
     * @example
     * // Get one PurchaseOrder
     * const purchaseOrder = await prisma.purchaseOrder.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PurchaseOrderFindFirstOrThrowArgs>(args?: SelectSubset<T, PurchaseOrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__PurchaseOrderClient<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PurchaseOrders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PurchaseOrders
     * const purchaseOrders = await prisma.purchaseOrder.findMany()
     * 
     * // Get first 10 PurchaseOrders
     * const purchaseOrders = await prisma.purchaseOrder.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const purchaseOrderWithIdOnly = await prisma.purchaseOrder.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PurchaseOrderFindManyArgs>(args?: SelectSubset<T, PurchaseOrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PurchaseOrder.
     * @param {PurchaseOrderCreateArgs} args - Arguments to create a PurchaseOrder.
     * @example
     * // Create one PurchaseOrder
     * const PurchaseOrder = await prisma.purchaseOrder.create({
     *   data: {
     *     // ... data to create a PurchaseOrder
     *   }
     * })
     * 
     */
    create<T extends PurchaseOrderCreateArgs>(args: SelectSubset<T, PurchaseOrderCreateArgs<ExtArgs>>): Prisma__PurchaseOrderClient<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PurchaseOrders.
     * @param {PurchaseOrderCreateManyArgs} args - Arguments to create many PurchaseOrders.
     * @example
     * // Create many PurchaseOrders
     * const purchaseOrder = await prisma.purchaseOrder.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PurchaseOrderCreateManyArgs>(args?: SelectSubset<T, PurchaseOrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PurchaseOrders and returns the data saved in the database.
     * @param {PurchaseOrderCreateManyAndReturnArgs} args - Arguments to create many PurchaseOrders.
     * @example
     * // Create many PurchaseOrders
     * const purchaseOrder = await prisma.purchaseOrder.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PurchaseOrders and only return the `id`
     * const purchaseOrderWithIdOnly = await prisma.purchaseOrder.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PurchaseOrderCreateManyAndReturnArgs>(args?: SelectSubset<T, PurchaseOrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PurchaseOrder.
     * @param {PurchaseOrderDeleteArgs} args - Arguments to delete one PurchaseOrder.
     * @example
     * // Delete one PurchaseOrder
     * const PurchaseOrder = await prisma.purchaseOrder.delete({
     *   where: {
     *     // ... filter to delete one PurchaseOrder
     *   }
     * })
     * 
     */
    delete<T extends PurchaseOrderDeleteArgs>(args: SelectSubset<T, PurchaseOrderDeleteArgs<ExtArgs>>): Prisma__PurchaseOrderClient<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PurchaseOrder.
     * @param {PurchaseOrderUpdateArgs} args - Arguments to update one PurchaseOrder.
     * @example
     * // Update one PurchaseOrder
     * const purchaseOrder = await prisma.purchaseOrder.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PurchaseOrderUpdateArgs>(args: SelectSubset<T, PurchaseOrderUpdateArgs<ExtArgs>>): Prisma__PurchaseOrderClient<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PurchaseOrders.
     * @param {PurchaseOrderDeleteManyArgs} args - Arguments to filter PurchaseOrders to delete.
     * @example
     * // Delete a few PurchaseOrders
     * const { count } = await prisma.purchaseOrder.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PurchaseOrderDeleteManyArgs>(args?: SelectSubset<T, PurchaseOrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PurchaseOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PurchaseOrders
     * const purchaseOrder = await prisma.purchaseOrder.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PurchaseOrderUpdateManyArgs>(args: SelectSubset<T, PurchaseOrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PurchaseOrder.
     * @param {PurchaseOrderUpsertArgs} args - Arguments to update or create a PurchaseOrder.
     * @example
     * // Update or create a PurchaseOrder
     * const purchaseOrder = await prisma.purchaseOrder.upsert({
     *   create: {
     *     // ... data to create a PurchaseOrder
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PurchaseOrder we want to update
     *   }
     * })
     */
    upsert<T extends PurchaseOrderUpsertArgs>(args: SelectSubset<T, PurchaseOrderUpsertArgs<ExtArgs>>): Prisma__PurchaseOrderClient<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PurchaseOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderCountArgs} args - Arguments to filter PurchaseOrders to count.
     * @example
     * // Count the number of PurchaseOrders
     * const count = await prisma.purchaseOrder.count({
     *   where: {
     *     // ... the filter for the PurchaseOrders we want to count
     *   }
     * })
    **/
    count<T extends PurchaseOrderCountArgs>(
      args?: Subset<T, PurchaseOrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PurchaseOrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PurchaseOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PurchaseOrderAggregateArgs>(args: Subset<T, PurchaseOrderAggregateArgs>): Prisma.PrismaPromise<GetPurchaseOrderAggregateType<T>>

    /**
     * Group by PurchaseOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderGroupByArgs} args - Group by arguments.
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
      T extends PurchaseOrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PurchaseOrderGroupByArgs['orderBy'] }
        : { orderBy?: PurchaseOrderGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PurchaseOrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPurchaseOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PurchaseOrder model
   */
  readonly fields: PurchaseOrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PurchaseOrder.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PurchaseOrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    contact<T extends ContactDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ContactDefaultArgs<ExtArgs>>): Prisma__ContactClient<$Result.GetResult<Prisma.$ContactPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    assignedUser<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    lines<T extends PurchaseOrder$linesArgs<ExtArgs> = {}>(args?: Subset<T, PurchaseOrder$linesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the PurchaseOrder model
   */ 
  interface PurchaseOrderFieldRefs {
    readonly id: FieldRef<"PurchaseOrder", 'Int'>
    readonly reference: FieldRef<"PurchaseOrder", 'String'>
    readonly contactId: FieldRef<"PurchaseOrder", 'Int'>
    readonly assignedUserId: FieldRef<"PurchaseOrder", 'Int'>
    readonly status: FieldRef<"PurchaseOrder", 'PurchaseOrderStatus'>
    readonly orderDate: FieldRef<"PurchaseOrder", 'DateTime'>
    readonly receiveDate: FieldRef<"PurchaseOrder", 'DateTime'>
    readonly notes: FieldRef<"PurchaseOrder", 'String'>
    readonly createdAt: FieldRef<"PurchaseOrder", 'DateTime'>
    readonly updatedAt: FieldRef<"PurchaseOrder", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PurchaseOrder findUnique
   */
  export type PurchaseOrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrder to fetch.
     */
    where: PurchaseOrderWhereUniqueInput
  }

  /**
   * PurchaseOrder findUniqueOrThrow
   */
  export type PurchaseOrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrder to fetch.
     */
    where: PurchaseOrderWhereUniqueInput
  }

  /**
   * PurchaseOrder findFirst
   */
  export type PurchaseOrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrder to fetch.
     */
    where?: PurchaseOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PurchaseOrders to fetch.
     */
    orderBy?: PurchaseOrderOrderByWithRelationInput | PurchaseOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PurchaseOrders.
     */
    cursor?: PurchaseOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PurchaseOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PurchaseOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PurchaseOrders.
     */
    distinct?: PurchaseOrderScalarFieldEnum | PurchaseOrderScalarFieldEnum[]
  }

  /**
   * PurchaseOrder findFirstOrThrow
   */
  export type PurchaseOrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrder to fetch.
     */
    where?: PurchaseOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PurchaseOrders to fetch.
     */
    orderBy?: PurchaseOrderOrderByWithRelationInput | PurchaseOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PurchaseOrders.
     */
    cursor?: PurchaseOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PurchaseOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PurchaseOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PurchaseOrders.
     */
    distinct?: PurchaseOrderScalarFieldEnum | PurchaseOrderScalarFieldEnum[]
  }

  /**
   * PurchaseOrder findMany
   */
  export type PurchaseOrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrders to fetch.
     */
    where?: PurchaseOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PurchaseOrders to fetch.
     */
    orderBy?: PurchaseOrderOrderByWithRelationInput | PurchaseOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PurchaseOrders.
     */
    cursor?: PurchaseOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PurchaseOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PurchaseOrders.
     */
    skip?: number
    distinct?: PurchaseOrderScalarFieldEnum | PurchaseOrderScalarFieldEnum[]
  }

  /**
   * PurchaseOrder create
   */
  export type PurchaseOrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    /**
     * The data needed to create a PurchaseOrder.
     */
    data: XOR<PurchaseOrderCreateInput, PurchaseOrderUncheckedCreateInput>
  }

  /**
   * PurchaseOrder createMany
   */
  export type PurchaseOrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PurchaseOrders.
     */
    data: PurchaseOrderCreateManyInput | PurchaseOrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PurchaseOrder createManyAndReturn
   */
  export type PurchaseOrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PurchaseOrders.
     */
    data: PurchaseOrderCreateManyInput | PurchaseOrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PurchaseOrder update
   */
  export type PurchaseOrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    /**
     * The data needed to update a PurchaseOrder.
     */
    data: XOR<PurchaseOrderUpdateInput, PurchaseOrderUncheckedUpdateInput>
    /**
     * Choose, which PurchaseOrder to update.
     */
    where: PurchaseOrderWhereUniqueInput
  }

  /**
   * PurchaseOrder updateMany
   */
  export type PurchaseOrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PurchaseOrders.
     */
    data: XOR<PurchaseOrderUpdateManyMutationInput, PurchaseOrderUncheckedUpdateManyInput>
    /**
     * Filter which PurchaseOrders to update
     */
    where?: PurchaseOrderWhereInput
  }

  /**
   * PurchaseOrder upsert
   */
  export type PurchaseOrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    /**
     * The filter to search for the PurchaseOrder to update in case it exists.
     */
    where: PurchaseOrderWhereUniqueInput
    /**
     * In case the PurchaseOrder found by the `where` argument doesn't exist, create a new PurchaseOrder with this data.
     */
    create: XOR<PurchaseOrderCreateInput, PurchaseOrderUncheckedCreateInput>
    /**
     * In case the PurchaseOrder was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PurchaseOrderUpdateInput, PurchaseOrderUncheckedUpdateInput>
  }

  /**
   * PurchaseOrder delete
   */
  export type PurchaseOrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
    /**
     * Filter which PurchaseOrder to delete.
     */
    where: PurchaseOrderWhereUniqueInput
  }

  /**
   * PurchaseOrder deleteMany
   */
  export type PurchaseOrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PurchaseOrders to delete
     */
    where?: PurchaseOrderWhereInput
  }

  /**
   * PurchaseOrder.lines
   */
  export type PurchaseOrder$linesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    where?: PurchaseOrderLineWhereInput
    orderBy?: PurchaseOrderLineOrderByWithRelationInput | PurchaseOrderLineOrderByWithRelationInput[]
    cursor?: PurchaseOrderLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PurchaseOrderLineScalarFieldEnum | PurchaseOrderLineScalarFieldEnum[]
  }

  /**
   * PurchaseOrder without action
   */
  export type PurchaseOrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: PurchaseOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderInclude<ExtArgs> | null
  }


  /**
   * Model PurchaseOrderLine
   */

  export type AggregatePurchaseOrderLine = {
    _count: PurchaseOrderLineCountAggregateOutputType | null
    _avg: PurchaseOrderLineAvgAggregateOutputType | null
    _sum: PurchaseOrderLineSumAggregateOutputType | null
    _min: PurchaseOrderLineMinAggregateOutputType | null
    _max: PurchaseOrderLineMaxAggregateOutputType | null
  }

  export type PurchaseOrderLineAvgAggregateOutputType = {
    id: number | null
    purchaseOrderId: number | null
    productId: number | null
    quantity: number | null
    receivedQty: number | null
    unitPrice: number | null
  }

  export type PurchaseOrderLineSumAggregateOutputType = {
    id: number | null
    purchaseOrderId: number | null
    productId: number | null
    quantity: number | null
    receivedQty: number | null
    unitPrice: number | null
  }

  export type PurchaseOrderLineMinAggregateOutputType = {
    id: number | null
    purchaseOrderId: number | null
    productId: number | null
    quantity: number | null
    receivedQty: number | null
    unitPrice: number | null
  }

  export type PurchaseOrderLineMaxAggregateOutputType = {
    id: number | null
    purchaseOrderId: number | null
    productId: number | null
    quantity: number | null
    receivedQty: number | null
    unitPrice: number | null
  }

  export type PurchaseOrderLineCountAggregateOutputType = {
    id: number
    purchaseOrderId: number
    productId: number
    quantity: number
    receivedQty: number
    unitPrice: number
    _all: number
  }


  export type PurchaseOrderLineAvgAggregateInputType = {
    id?: true
    purchaseOrderId?: true
    productId?: true
    quantity?: true
    receivedQty?: true
    unitPrice?: true
  }

  export type PurchaseOrderLineSumAggregateInputType = {
    id?: true
    purchaseOrderId?: true
    productId?: true
    quantity?: true
    receivedQty?: true
    unitPrice?: true
  }

  export type PurchaseOrderLineMinAggregateInputType = {
    id?: true
    purchaseOrderId?: true
    productId?: true
    quantity?: true
    receivedQty?: true
    unitPrice?: true
  }

  export type PurchaseOrderLineMaxAggregateInputType = {
    id?: true
    purchaseOrderId?: true
    productId?: true
    quantity?: true
    receivedQty?: true
    unitPrice?: true
  }

  export type PurchaseOrderLineCountAggregateInputType = {
    id?: true
    purchaseOrderId?: true
    productId?: true
    quantity?: true
    receivedQty?: true
    unitPrice?: true
    _all?: true
  }

  export type PurchaseOrderLineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PurchaseOrderLine to aggregate.
     */
    where?: PurchaseOrderLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PurchaseOrderLines to fetch.
     */
    orderBy?: PurchaseOrderLineOrderByWithRelationInput | PurchaseOrderLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PurchaseOrderLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PurchaseOrderLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PurchaseOrderLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PurchaseOrderLines
    **/
    _count?: true | PurchaseOrderLineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PurchaseOrderLineAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PurchaseOrderLineSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PurchaseOrderLineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PurchaseOrderLineMaxAggregateInputType
  }

  export type GetPurchaseOrderLineAggregateType<T extends PurchaseOrderLineAggregateArgs> = {
        [P in keyof T & keyof AggregatePurchaseOrderLine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePurchaseOrderLine[P]>
      : GetScalarType<T[P], AggregatePurchaseOrderLine[P]>
  }




  export type PurchaseOrderLineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PurchaseOrderLineWhereInput
    orderBy?: PurchaseOrderLineOrderByWithAggregationInput | PurchaseOrderLineOrderByWithAggregationInput[]
    by: PurchaseOrderLineScalarFieldEnum[] | PurchaseOrderLineScalarFieldEnum
    having?: PurchaseOrderLineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PurchaseOrderLineCountAggregateInputType | true
    _avg?: PurchaseOrderLineAvgAggregateInputType
    _sum?: PurchaseOrderLineSumAggregateInputType
    _min?: PurchaseOrderLineMinAggregateInputType
    _max?: PurchaseOrderLineMaxAggregateInputType
  }

  export type PurchaseOrderLineGroupByOutputType = {
    id: number
    purchaseOrderId: number
    productId: number
    quantity: number
    receivedQty: number
    unitPrice: number
    _count: PurchaseOrderLineCountAggregateOutputType | null
    _avg: PurchaseOrderLineAvgAggregateOutputType | null
    _sum: PurchaseOrderLineSumAggregateOutputType | null
    _min: PurchaseOrderLineMinAggregateOutputType | null
    _max: PurchaseOrderLineMaxAggregateOutputType | null
  }

  type GetPurchaseOrderLineGroupByPayload<T extends PurchaseOrderLineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PurchaseOrderLineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PurchaseOrderLineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PurchaseOrderLineGroupByOutputType[P]>
            : GetScalarType<T[P], PurchaseOrderLineGroupByOutputType[P]>
        }
      >
    >


  export type PurchaseOrderLineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    purchaseOrderId?: boolean
    productId?: boolean
    quantity?: boolean
    receivedQty?: boolean
    unitPrice?: boolean
    purchaseOrder?: boolean | PurchaseOrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["purchaseOrderLine"]>

  export type PurchaseOrderLineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    purchaseOrderId?: boolean
    productId?: boolean
    quantity?: boolean
    receivedQty?: boolean
    unitPrice?: boolean
    purchaseOrder?: boolean | PurchaseOrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["purchaseOrderLine"]>

  export type PurchaseOrderLineSelectScalar = {
    id?: boolean
    purchaseOrderId?: boolean
    productId?: boolean
    quantity?: boolean
    receivedQty?: boolean
    unitPrice?: boolean
  }

  export type PurchaseOrderLineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    purchaseOrder?: boolean | PurchaseOrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type PurchaseOrderLineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    purchaseOrder?: boolean | PurchaseOrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $PurchaseOrderLinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PurchaseOrderLine"
    objects: {
      purchaseOrder: Prisma.$PurchaseOrderPayload<ExtArgs>
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      purchaseOrderId: number
      productId: number
      quantity: number
      receivedQty: number
      unitPrice: number
    }, ExtArgs["result"]["purchaseOrderLine"]>
    composites: {}
  }

  type PurchaseOrderLineGetPayload<S extends boolean | null | undefined | PurchaseOrderLineDefaultArgs> = $Result.GetResult<Prisma.$PurchaseOrderLinePayload, S>

  type PurchaseOrderLineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PurchaseOrderLineFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PurchaseOrderLineCountAggregateInputType | true
    }

  export interface PurchaseOrderLineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PurchaseOrderLine'], meta: { name: 'PurchaseOrderLine' } }
    /**
     * Find zero or one PurchaseOrderLine that matches the filter.
     * @param {PurchaseOrderLineFindUniqueArgs} args - Arguments to find a PurchaseOrderLine
     * @example
     * // Get one PurchaseOrderLine
     * const purchaseOrderLine = await prisma.purchaseOrderLine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PurchaseOrderLineFindUniqueArgs>(args: SelectSubset<T, PurchaseOrderLineFindUniqueArgs<ExtArgs>>): Prisma__PurchaseOrderLineClient<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PurchaseOrderLine that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PurchaseOrderLineFindUniqueOrThrowArgs} args - Arguments to find a PurchaseOrderLine
     * @example
     * // Get one PurchaseOrderLine
     * const purchaseOrderLine = await prisma.purchaseOrderLine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PurchaseOrderLineFindUniqueOrThrowArgs>(args: SelectSubset<T, PurchaseOrderLineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PurchaseOrderLineClient<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PurchaseOrderLine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderLineFindFirstArgs} args - Arguments to find a PurchaseOrderLine
     * @example
     * // Get one PurchaseOrderLine
     * const purchaseOrderLine = await prisma.purchaseOrderLine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PurchaseOrderLineFindFirstArgs>(args?: SelectSubset<T, PurchaseOrderLineFindFirstArgs<ExtArgs>>): Prisma__PurchaseOrderLineClient<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PurchaseOrderLine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderLineFindFirstOrThrowArgs} args - Arguments to find a PurchaseOrderLine
     * @example
     * // Get one PurchaseOrderLine
     * const purchaseOrderLine = await prisma.purchaseOrderLine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PurchaseOrderLineFindFirstOrThrowArgs>(args?: SelectSubset<T, PurchaseOrderLineFindFirstOrThrowArgs<ExtArgs>>): Prisma__PurchaseOrderLineClient<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PurchaseOrderLines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderLineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PurchaseOrderLines
     * const purchaseOrderLines = await prisma.purchaseOrderLine.findMany()
     * 
     * // Get first 10 PurchaseOrderLines
     * const purchaseOrderLines = await prisma.purchaseOrderLine.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const purchaseOrderLineWithIdOnly = await prisma.purchaseOrderLine.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PurchaseOrderLineFindManyArgs>(args?: SelectSubset<T, PurchaseOrderLineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PurchaseOrderLine.
     * @param {PurchaseOrderLineCreateArgs} args - Arguments to create a PurchaseOrderLine.
     * @example
     * // Create one PurchaseOrderLine
     * const PurchaseOrderLine = await prisma.purchaseOrderLine.create({
     *   data: {
     *     // ... data to create a PurchaseOrderLine
     *   }
     * })
     * 
     */
    create<T extends PurchaseOrderLineCreateArgs>(args: SelectSubset<T, PurchaseOrderLineCreateArgs<ExtArgs>>): Prisma__PurchaseOrderLineClient<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PurchaseOrderLines.
     * @param {PurchaseOrderLineCreateManyArgs} args - Arguments to create many PurchaseOrderLines.
     * @example
     * // Create many PurchaseOrderLines
     * const purchaseOrderLine = await prisma.purchaseOrderLine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PurchaseOrderLineCreateManyArgs>(args?: SelectSubset<T, PurchaseOrderLineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PurchaseOrderLines and returns the data saved in the database.
     * @param {PurchaseOrderLineCreateManyAndReturnArgs} args - Arguments to create many PurchaseOrderLines.
     * @example
     * // Create many PurchaseOrderLines
     * const purchaseOrderLine = await prisma.purchaseOrderLine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PurchaseOrderLines and only return the `id`
     * const purchaseOrderLineWithIdOnly = await prisma.purchaseOrderLine.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PurchaseOrderLineCreateManyAndReturnArgs>(args?: SelectSubset<T, PurchaseOrderLineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PurchaseOrderLine.
     * @param {PurchaseOrderLineDeleteArgs} args - Arguments to delete one PurchaseOrderLine.
     * @example
     * // Delete one PurchaseOrderLine
     * const PurchaseOrderLine = await prisma.purchaseOrderLine.delete({
     *   where: {
     *     // ... filter to delete one PurchaseOrderLine
     *   }
     * })
     * 
     */
    delete<T extends PurchaseOrderLineDeleteArgs>(args: SelectSubset<T, PurchaseOrderLineDeleteArgs<ExtArgs>>): Prisma__PurchaseOrderLineClient<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PurchaseOrderLine.
     * @param {PurchaseOrderLineUpdateArgs} args - Arguments to update one PurchaseOrderLine.
     * @example
     * // Update one PurchaseOrderLine
     * const purchaseOrderLine = await prisma.purchaseOrderLine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PurchaseOrderLineUpdateArgs>(args: SelectSubset<T, PurchaseOrderLineUpdateArgs<ExtArgs>>): Prisma__PurchaseOrderLineClient<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PurchaseOrderLines.
     * @param {PurchaseOrderLineDeleteManyArgs} args - Arguments to filter PurchaseOrderLines to delete.
     * @example
     * // Delete a few PurchaseOrderLines
     * const { count } = await prisma.purchaseOrderLine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PurchaseOrderLineDeleteManyArgs>(args?: SelectSubset<T, PurchaseOrderLineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PurchaseOrderLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderLineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PurchaseOrderLines
     * const purchaseOrderLine = await prisma.purchaseOrderLine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PurchaseOrderLineUpdateManyArgs>(args: SelectSubset<T, PurchaseOrderLineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PurchaseOrderLine.
     * @param {PurchaseOrderLineUpsertArgs} args - Arguments to update or create a PurchaseOrderLine.
     * @example
     * // Update or create a PurchaseOrderLine
     * const purchaseOrderLine = await prisma.purchaseOrderLine.upsert({
     *   create: {
     *     // ... data to create a PurchaseOrderLine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PurchaseOrderLine we want to update
     *   }
     * })
     */
    upsert<T extends PurchaseOrderLineUpsertArgs>(args: SelectSubset<T, PurchaseOrderLineUpsertArgs<ExtArgs>>): Prisma__PurchaseOrderLineClient<$Result.GetResult<Prisma.$PurchaseOrderLinePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PurchaseOrderLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderLineCountArgs} args - Arguments to filter PurchaseOrderLines to count.
     * @example
     * // Count the number of PurchaseOrderLines
     * const count = await prisma.purchaseOrderLine.count({
     *   where: {
     *     // ... the filter for the PurchaseOrderLines we want to count
     *   }
     * })
    **/
    count<T extends PurchaseOrderLineCountArgs>(
      args?: Subset<T, PurchaseOrderLineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PurchaseOrderLineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PurchaseOrderLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderLineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PurchaseOrderLineAggregateArgs>(args: Subset<T, PurchaseOrderLineAggregateArgs>): Prisma.PrismaPromise<GetPurchaseOrderLineAggregateType<T>>

    /**
     * Group by PurchaseOrderLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PurchaseOrderLineGroupByArgs} args - Group by arguments.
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
      T extends PurchaseOrderLineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PurchaseOrderLineGroupByArgs['orderBy'] }
        : { orderBy?: PurchaseOrderLineGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PurchaseOrderLineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPurchaseOrderLineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PurchaseOrderLine model
   */
  readonly fields: PurchaseOrderLineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PurchaseOrderLine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PurchaseOrderLineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    purchaseOrder<T extends PurchaseOrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PurchaseOrderDefaultArgs<ExtArgs>>): Prisma__PurchaseOrderClient<$Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the PurchaseOrderLine model
   */ 
  interface PurchaseOrderLineFieldRefs {
    readonly id: FieldRef<"PurchaseOrderLine", 'Int'>
    readonly purchaseOrderId: FieldRef<"PurchaseOrderLine", 'Int'>
    readonly productId: FieldRef<"PurchaseOrderLine", 'Int'>
    readonly quantity: FieldRef<"PurchaseOrderLine", 'Int'>
    readonly receivedQty: FieldRef<"PurchaseOrderLine", 'Int'>
    readonly unitPrice: FieldRef<"PurchaseOrderLine", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * PurchaseOrderLine findUnique
   */
  export type PurchaseOrderLineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrderLine to fetch.
     */
    where: PurchaseOrderLineWhereUniqueInput
  }

  /**
   * PurchaseOrderLine findUniqueOrThrow
   */
  export type PurchaseOrderLineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrderLine to fetch.
     */
    where: PurchaseOrderLineWhereUniqueInput
  }

  /**
   * PurchaseOrderLine findFirst
   */
  export type PurchaseOrderLineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrderLine to fetch.
     */
    where?: PurchaseOrderLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PurchaseOrderLines to fetch.
     */
    orderBy?: PurchaseOrderLineOrderByWithRelationInput | PurchaseOrderLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PurchaseOrderLines.
     */
    cursor?: PurchaseOrderLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PurchaseOrderLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PurchaseOrderLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PurchaseOrderLines.
     */
    distinct?: PurchaseOrderLineScalarFieldEnum | PurchaseOrderLineScalarFieldEnum[]
  }

  /**
   * PurchaseOrderLine findFirstOrThrow
   */
  export type PurchaseOrderLineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrderLine to fetch.
     */
    where?: PurchaseOrderLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PurchaseOrderLines to fetch.
     */
    orderBy?: PurchaseOrderLineOrderByWithRelationInput | PurchaseOrderLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PurchaseOrderLines.
     */
    cursor?: PurchaseOrderLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PurchaseOrderLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PurchaseOrderLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PurchaseOrderLines.
     */
    distinct?: PurchaseOrderLineScalarFieldEnum | PurchaseOrderLineScalarFieldEnum[]
  }

  /**
   * PurchaseOrderLine findMany
   */
  export type PurchaseOrderLineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    /**
     * Filter, which PurchaseOrderLines to fetch.
     */
    where?: PurchaseOrderLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PurchaseOrderLines to fetch.
     */
    orderBy?: PurchaseOrderLineOrderByWithRelationInput | PurchaseOrderLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PurchaseOrderLines.
     */
    cursor?: PurchaseOrderLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PurchaseOrderLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PurchaseOrderLines.
     */
    skip?: number
    distinct?: PurchaseOrderLineScalarFieldEnum | PurchaseOrderLineScalarFieldEnum[]
  }

  /**
   * PurchaseOrderLine create
   */
  export type PurchaseOrderLineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    /**
     * The data needed to create a PurchaseOrderLine.
     */
    data: XOR<PurchaseOrderLineCreateInput, PurchaseOrderLineUncheckedCreateInput>
  }

  /**
   * PurchaseOrderLine createMany
   */
  export type PurchaseOrderLineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PurchaseOrderLines.
     */
    data: PurchaseOrderLineCreateManyInput | PurchaseOrderLineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PurchaseOrderLine createManyAndReturn
   */
  export type PurchaseOrderLineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PurchaseOrderLines.
     */
    data: PurchaseOrderLineCreateManyInput | PurchaseOrderLineCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PurchaseOrderLine update
   */
  export type PurchaseOrderLineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    /**
     * The data needed to update a PurchaseOrderLine.
     */
    data: XOR<PurchaseOrderLineUpdateInput, PurchaseOrderLineUncheckedUpdateInput>
    /**
     * Choose, which PurchaseOrderLine to update.
     */
    where: PurchaseOrderLineWhereUniqueInput
  }

  /**
   * PurchaseOrderLine updateMany
   */
  export type PurchaseOrderLineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PurchaseOrderLines.
     */
    data: XOR<PurchaseOrderLineUpdateManyMutationInput, PurchaseOrderLineUncheckedUpdateManyInput>
    /**
     * Filter which PurchaseOrderLines to update
     */
    where?: PurchaseOrderLineWhereInput
  }

  /**
   * PurchaseOrderLine upsert
   */
  export type PurchaseOrderLineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    /**
     * The filter to search for the PurchaseOrderLine to update in case it exists.
     */
    where: PurchaseOrderLineWhereUniqueInput
    /**
     * In case the PurchaseOrderLine found by the `where` argument doesn't exist, create a new PurchaseOrderLine with this data.
     */
    create: XOR<PurchaseOrderLineCreateInput, PurchaseOrderLineUncheckedCreateInput>
    /**
     * In case the PurchaseOrderLine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PurchaseOrderLineUpdateInput, PurchaseOrderLineUncheckedUpdateInput>
  }

  /**
   * PurchaseOrderLine delete
   */
  export type PurchaseOrderLineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
    /**
     * Filter which PurchaseOrderLine to delete.
     */
    where: PurchaseOrderLineWhereUniqueInput
  }

  /**
   * PurchaseOrderLine deleteMany
   */
  export type PurchaseOrderLineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PurchaseOrderLines to delete
     */
    where?: PurchaseOrderLineWhereInput
  }

  /**
   * PurchaseOrderLine without action
   */
  export type PurchaseOrderLineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrderLine
     */
    select?: PurchaseOrderLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PurchaseOrderLineInclude<ExtArgs> | null
  }


  /**
   * Model BillOfMaterial
   */

  export type AggregateBillOfMaterial = {
    _count: BillOfMaterialCountAggregateOutputType | null
    _avg: BillOfMaterialAvgAggregateOutputType | null
    _sum: BillOfMaterialSumAggregateOutputType | null
    _min: BillOfMaterialMinAggregateOutputType | null
    _max: BillOfMaterialMaxAggregateOutputType | null
  }

  export type BillOfMaterialAvgAggregateOutputType = {
    id: number | null
    productId: number | null
    quantity: number | null
  }

  export type BillOfMaterialSumAggregateOutputType = {
    id: number | null
    productId: number | null
    quantity: number | null
  }

  export type BillOfMaterialMinAggregateOutputType = {
    id: number | null
    name: string | null
    productId: number | null
    quantity: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BillOfMaterialMaxAggregateOutputType = {
    id: number | null
    name: string | null
    productId: number | null
    quantity: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BillOfMaterialCountAggregateOutputType = {
    id: number
    name: number
    productId: number
    quantity: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type BillOfMaterialAvgAggregateInputType = {
    id?: true
    productId?: true
    quantity?: true
  }

  export type BillOfMaterialSumAggregateInputType = {
    id?: true
    productId?: true
    quantity?: true
  }

  export type BillOfMaterialMinAggregateInputType = {
    id?: true
    name?: true
    productId?: true
    quantity?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BillOfMaterialMaxAggregateInputType = {
    id?: true
    name?: true
    productId?: true
    quantity?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BillOfMaterialCountAggregateInputType = {
    id?: true
    name?: true
    productId?: true
    quantity?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type BillOfMaterialAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BillOfMaterial to aggregate.
     */
    where?: BillOfMaterialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillOfMaterials to fetch.
     */
    orderBy?: BillOfMaterialOrderByWithRelationInput | BillOfMaterialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BillOfMaterialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillOfMaterials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillOfMaterials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BillOfMaterials
    **/
    _count?: true | BillOfMaterialCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BillOfMaterialAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BillOfMaterialSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BillOfMaterialMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BillOfMaterialMaxAggregateInputType
  }

  export type GetBillOfMaterialAggregateType<T extends BillOfMaterialAggregateArgs> = {
        [P in keyof T & keyof AggregateBillOfMaterial]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBillOfMaterial[P]>
      : GetScalarType<T[P], AggregateBillOfMaterial[P]>
  }




  export type BillOfMaterialGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BillOfMaterialWhereInput
    orderBy?: BillOfMaterialOrderByWithAggregationInput | BillOfMaterialOrderByWithAggregationInput[]
    by: BillOfMaterialScalarFieldEnum[] | BillOfMaterialScalarFieldEnum
    having?: BillOfMaterialScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BillOfMaterialCountAggregateInputType | true
    _avg?: BillOfMaterialAvgAggregateInputType
    _sum?: BillOfMaterialSumAggregateInputType
    _min?: BillOfMaterialMinAggregateInputType
    _max?: BillOfMaterialMaxAggregateInputType
  }

  export type BillOfMaterialGroupByOutputType = {
    id: number
    name: string
    productId: number
    quantity: number
    createdAt: Date
    updatedAt: Date
    _count: BillOfMaterialCountAggregateOutputType | null
    _avg: BillOfMaterialAvgAggregateOutputType | null
    _sum: BillOfMaterialSumAggregateOutputType | null
    _min: BillOfMaterialMinAggregateOutputType | null
    _max: BillOfMaterialMaxAggregateOutputType | null
  }

  type GetBillOfMaterialGroupByPayload<T extends BillOfMaterialGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BillOfMaterialGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BillOfMaterialGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BillOfMaterialGroupByOutputType[P]>
            : GetScalarType<T[P], BillOfMaterialGroupByOutputType[P]>
        }
      >
    >


  export type BillOfMaterialSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    productId?: boolean
    quantity?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    lines?: boolean | BillOfMaterial$linesArgs<ExtArgs>
    manufacturingOrders?: boolean | BillOfMaterial$manufacturingOrdersArgs<ExtArgs>
    _count?: boolean | BillOfMaterialCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["billOfMaterial"]>

  export type BillOfMaterialSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    productId?: boolean
    quantity?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["billOfMaterial"]>

  export type BillOfMaterialSelectScalar = {
    id?: boolean
    name?: boolean
    productId?: boolean
    quantity?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type BillOfMaterialInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    lines?: boolean | BillOfMaterial$linesArgs<ExtArgs>
    manufacturingOrders?: boolean | BillOfMaterial$manufacturingOrdersArgs<ExtArgs>
    _count?: boolean | BillOfMaterialCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BillOfMaterialIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $BillOfMaterialPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BillOfMaterial"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      lines: Prisma.$BOMLinePayload<ExtArgs>[]
      manufacturingOrders: Prisma.$ManufacturingOrderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      productId: number
      quantity: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["billOfMaterial"]>
    composites: {}
  }

  type BillOfMaterialGetPayload<S extends boolean | null | undefined | BillOfMaterialDefaultArgs> = $Result.GetResult<Prisma.$BillOfMaterialPayload, S>

  type BillOfMaterialCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<BillOfMaterialFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: BillOfMaterialCountAggregateInputType | true
    }

  export interface BillOfMaterialDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BillOfMaterial'], meta: { name: 'BillOfMaterial' } }
    /**
     * Find zero or one BillOfMaterial that matches the filter.
     * @param {BillOfMaterialFindUniqueArgs} args - Arguments to find a BillOfMaterial
     * @example
     * // Get one BillOfMaterial
     * const billOfMaterial = await prisma.billOfMaterial.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BillOfMaterialFindUniqueArgs>(args: SelectSubset<T, BillOfMaterialFindUniqueArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one BillOfMaterial that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {BillOfMaterialFindUniqueOrThrowArgs} args - Arguments to find a BillOfMaterial
     * @example
     * // Get one BillOfMaterial
     * const billOfMaterial = await prisma.billOfMaterial.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BillOfMaterialFindUniqueOrThrowArgs>(args: SelectSubset<T, BillOfMaterialFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first BillOfMaterial that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillOfMaterialFindFirstArgs} args - Arguments to find a BillOfMaterial
     * @example
     * // Get one BillOfMaterial
     * const billOfMaterial = await prisma.billOfMaterial.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BillOfMaterialFindFirstArgs>(args?: SelectSubset<T, BillOfMaterialFindFirstArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first BillOfMaterial that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillOfMaterialFindFirstOrThrowArgs} args - Arguments to find a BillOfMaterial
     * @example
     * // Get one BillOfMaterial
     * const billOfMaterial = await prisma.billOfMaterial.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BillOfMaterialFindFirstOrThrowArgs>(args?: SelectSubset<T, BillOfMaterialFindFirstOrThrowArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more BillOfMaterials that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillOfMaterialFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BillOfMaterials
     * const billOfMaterials = await prisma.billOfMaterial.findMany()
     * 
     * // Get first 10 BillOfMaterials
     * const billOfMaterials = await prisma.billOfMaterial.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const billOfMaterialWithIdOnly = await prisma.billOfMaterial.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BillOfMaterialFindManyArgs>(args?: SelectSubset<T, BillOfMaterialFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a BillOfMaterial.
     * @param {BillOfMaterialCreateArgs} args - Arguments to create a BillOfMaterial.
     * @example
     * // Create one BillOfMaterial
     * const BillOfMaterial = await prisma.billOfMaterial.create({
     *   data: {
     *     // ... data to create a BillOfMaterial
     *   }
     * })
     * 
     */
    create<T extends BillOfMaterialCreateArgs>(args: SelectSubset<T, BillOfMaterialCreateArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many BillOfMaterials.
     * @param {BillOfMaterialCreateManyArgs} args - Arguments to create many BillOfMaterials.
     * @example
     * // Create many BillOfMaterials
     * const billOfMaterial = await prisma.billOfMaterial.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BillOfMaterialCreateManyArgs>(args?: SelectSubset<T, BillOfMaterialCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BillOfMaterials and returns the data saved in the database.
     * @param {BillOfMaterialCreateManyAndReturnArgs} args - Arguments to create many BillOfMaterials.
     * @example
     * // Create many BillOfMaterials
     * const billOfMaterial = await prisma.billOfMaterial.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BillOfMaterials and only return the `id`
     * const billOfMaterialWithIdOnly = await prisma.billOfMaterial.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BillOfMaterialCreateManyAndReturnArgs>(args?: SelectSubset<T, BillOfMaterialCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a BillOfMaterial.
     * @param {BillOfMaterialDeleteArgs} args - Arguments to delete one BillOfMaterial.
     * @example
     * // Delete one BillOfMaterial
     * const BillOfMaterial = await prisma.billOfMaterial.delete({
     *   where: {
     *     // ... filter to delete one BillOfMaterial
     *   }
     * })
     * 
     */
    delete<T extends BillOfMaterialDeleteArgs>(args: SelectSubset<T, BillOfMaterialDeleteArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one BillOfMaterial.
     * @param {BillOfMaterialUpdateArgs} args - Arguments to update one BillOfMaterial.
     * @example
     * // Update one BillOfMaterial
     * const billOfMaterial = await prisma.billOfMaterial.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BillOfMaterialUpdateArgs>(args: SelectSubset<T, BillOfMaterialUpdateArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more BillOfMaterials.
     * @param {BillOfMaterialDeleteManyArgs} args - Arguments to filter BillOfMaterials to delete.
     * @example
     * // Delete a few BillOfMaterials
     * const { count } = await prisma.billOfMaterial.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BillOfMaterialDeleteManyArgs>(args?: SelectSubset<T, BillOfMaterialDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BillOfMaterials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillOfMaterialUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BillOfMaterials
     * const billOfMaterial = await prisma.billOfMaterial.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BillOfMaterialUpdateManyArgs>(args: SelectSubset<T, BillOfMaterialUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one BillOfMaterial.
     * @param {BillOfMaterialUpsertArgs} args - Arguments to update or create a BillOfMaterial.
     * @example
     * // Update or create a BillOfMaterial
     * const billOfMaterial = await prisma.billOfMaterial.upsert({
     *   create: {
     *     // ... data to create a BillOfMaterial
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BillOfMaterial we want to update
     *   }
     * })
     */
    upsert<T extends BillOfMaterialUpsertArgs>(args: SelectSubset<T, BillOfMaterialUpsertArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of BillOfMaterials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillOfMaterialCountArgs} args - Arguments to filter BillOfMaterials to count.
     * @example
     * // Count the number of BillOfMaterials
     * const count = await prisma.billOfMaterial.count({
     *   where: {
     *     // ... the filter for the BillOfMaterials we want to count
     *   }
     * })
    **/
    count<T extends BillOfMaterialCountArgs>(
      args?: Subset<T, BillOfMaterialCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BillOfMaterialCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BillOfMaterial.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillOfMaterialAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BillOfMaterialAggregateArgs>(args: Subset<T, BillOfMaterialAggregateArgs>): Prisma.PrismaPromise<GetBillOfMaterialAggregateType<T>>

    /**
     * Group by BillOfMaterial.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillOfMaterialGroupByArgs} args - Group by arguments.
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
      T extends BillOfMaterialGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BillOfMaterialGroupByArgs['orderBy'] }
        : { orderBy?: BillOfMaterialGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BillOfMaterialGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBillOfMaterialGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BillOfMaterial model
   */
  readonly fields: BillOfMaterialFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BillOfMaterial.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BillOfMaterialClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    lines<T extends BillOfMaterial$linesArgs<ExtArgs> = {}>(args?: Subset<T, BillOfMaterial$linesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "findMany"> | Null>
    manufacturingOrders<T extends BillOfMaterial$manufacturingOrdersArgs<ExtArgs> = {}>(args?: Subset<T, BillOfMaterial$manufacturingOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the BillOfMaterial model
   */ 
  interface BillOfMaterialFieldRefs {
    readonly id: FieldRef<"BillOfMaterial", 'Int'>
    readonly name: FieldRef<"BillOfMaterial", 'String'>
    readonly productId: FieldRef<"BillOfMaterial", 'Int'>
    readonly quantity: FieldRef<"BillOfMaterial", 'Int'>
    readonly createdAt: FieldRef<"BillOfMaterial", 'DateTime'>
    readonly updatedAt: FieldRef<"BillOfMaterial", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BillOfMaterial findUnique
   */
  export type BillOfMaterialFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    /**
     * Filter, which BillOfMaterial to fetch.
     */
    where: BillOfMaterialWhereUniqueInput
  }

  /**
   * BillOfMaterial findUniqueOrThrow
   */
  export type BillOfMaterialFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    /**
     * Filter, which BillOfMaterial to fetch.
     */
    where: BillOfMaterialWhereUniqueInput
  }

  /**
   * BillOfMaterial findFirst
   */
  export type BillOfMaterialFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    /**
     * Filter, which BillOfMaterial to fetch.
     */
    where?: BillOfMaterialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillOfMaterials to fetch.
     */
    orderBy?: BillOfMaterialOrderByWithRelationInput | BillOfMaterialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BillOfMaterials.
     */
    cursor?: BillOfMaterialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillOfMaterials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillOfMaterials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BillOfMaterials.
     */
    distinct?: BillOfMaterialScalarFieldEnum | BillOfMaterialScalarFieldEnum[]
  }

  /**
   * BillOfMaterial findFirstOrThrow
   */
  export type BillOfMaterialFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    /**
     * Filter, which BillOfMaterial to fetch.
     */
    where?: BillOfMaterialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillOfMaterials to fetch.
     */
    orderBy?: BillOfMaterialOrderByWithRelationInput | BillOfMaterialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BillOfMaterials.
     */
    cursor?: BillOfMaterialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillOfMaterials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillOfMaterials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BillOfMaterials.
     */
    distinct?: BillOfMaterialScalarFieldEnum | BillOfMaterialScalarFieldEnum[]
  }

  /**
   * BillOfMaterial findMany
   */
  export type BillOfMaterialFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    /**
     * Filter, which BillOfMaterials to fetch.
     */
    where?: BillOfMaterialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillOfMaterials to fetch.
     */
    orderBy?: BillOfMaterialOrderByWithRelationInput | BillOfMaterialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BillOfMaterials.
     */
    cursor?: BillOfMaterialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillOfMaterials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillOfMaterials.
     */
    skip?: number
    distinct?: BillOfMaterialScalarFieldEnum | BillOfMaterialScalarFieldEnum[]
  }

  /**
   * BillOfMaterial create
   */
  export type BillOfMaterialCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    /**
     * The data needed to create a BillOfMaterial.
     */
    data: XOR<BillOfMaterialCreateInput, BillOfMaterialUncheckedCreateInput>
  }

  /**
   * BillOfMaterial createMany
   */
  export type BillOfMaterialCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BillOfMaterials.
     */
    data: BillOfMaterialCreateManyInput | BillOfMaterialCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BillOfMaterial createManyAndReturn
   */
  export type BillOfMaterialCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many BillOfMaterials.
     */
    data: BillOfMaterialCreateManyInput | BillOfMaterialCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BillOfMaterial update
   */
  export type BillOfMaterialUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    /**
     * The data needed to update a BillOfMaterial.
     */
    data: XOR<BillOfMaterialUpdateInput, BillOfMaterialUncheckedUpdateInput>
    /**
     * Choose, which BillOfMaterial to update.
     */
    where: BillOfMaterialWhereUniqueInput
  }

  /**
   * BillOfMaterial updateMany
   */
  export type BillOfMaterialUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BillOfMaterials.
     */
    data: XOR<BillOfMaterialUpdateManyMutationInput, BillOfMaterialUncheckedUpdateManyInput>
    /**
     * Filter which BillOfMaterials to update
     */
    where?: BillOfMaterialWhereInput
  }

  /**
   * BillOfMaterial upsert
   */
  export type BillOfMaterialUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    /**
     * The filter to search for the BillOfMaterial to update in case it exists.
     */
    where: BillOfMaterialWhereUniqueInput
    /**
     * In case the BillOfMaterial found by the `where` argument doesn't exist, create a new BillOfMaterial with this data.
     */
    create: XOR<BillOfMaterialCreateInput, BillOfMaterialUncheckedCreateInput>
    /**
     * In case the BillOfMaterial was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BillOfMaterialUpdateInput, BillOfMaterialUncheckedUpdateInput>
  }

  /**
   * BillOfMaterial delete
   */
  export type BillOfMaterialDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    /**
     * Filter which BillOfMaterial to delete.
     */
    where: BillOfMaterialWhereUniqueInput
  }

  /**
   * BillOfMaterial deleteMany
   */
  export type BillOfMaterialDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BillOfMaterials to delete
     */
    where?: BillOfMaterialWhereInput
  }

  /**
   * BillOfMaterial.lines
   */
  export type BillOfMaterial$linesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    where?: BOMLineWhereInput
    orderBy?: BOMLineOrderByWithRelationInput | BOMLineOrderByWithRelationInput[]
    cursor?: BOMLineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BOMLineScalarFieldEnum | BOMLineScalarFieldEnum[]
  }

  /**
   * BillOfMaterial.manufacturingOrders
   */
  export type BillOfMaterial$manufacturingOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    where?: ManufacturingOrderWhereInput
    orderBy?: ManufacturingOrderOrderByWithRelationInput | ManufacturingOrderOrderByWithRelationInput[]
    cursor?: ManufacturingOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ManufacturingOrderScalarFieldEnum | ManufacturingOrderScalarFieldEnum[]
  }

  /**
   * BillOfMaterial without action
   */
  export type BillOfMaterialDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
  }


  /**
   * Model BOMLine
   */

  export type AggregateBOMLine = {
    _count: BOMLineCountAggregateOutputType | null
    _avg: BOMLineAvgAggregateOutputType | null
    _sum: BOMLineSumAggregateOutputType | null
    _min: BOMLineMinAggregateOutputType | null
    _max: BOMLineMaxAggregateOutputType | null
  }

  export type BOMLineAvgAggregateOutputType = {
    id: number | null
    bomId: number | null
    productId: number | null
    quantity: number | null
  }

  export type BOMLineSumAggregateOutputType = {
    id: number | null
    bomId: number | null
    productId: number | null
    quantity: number | null
  }

  export type BOMLineMinAggregateOutputType = {
    id: number | null
    bomId: number | null
    productId: number | null
    quantity: number | null
  }

  export type BOMLineMaxAggregateOutputType = {
    id: number | null
    bomId: number | null
    productId: number | null
    quantity: number | null
  }

  export type BOMLineCountAggregateOutputType = {
    id: number
    bomId: number
    productId: number
    quantity: number
    _all: number
  }


  export type BOMLineAvgAggregateInputType = {
    id?: true
    bomId?: true
    productId?: true
    quantity?: true
  }

  export type BOMLineSumAggregateInputType = {
    id?: true
    bomId?: true
    productId?: true
    quantity?: true
  }

  export type BOMLineMinAggregateInputType = {
    id?: true
    bomId?: true
    productId?: true
    quantity?: true
  }

  export type BOMLineMaxAggregateInputType = {
    id?: true
    bomId?: true
    productId?: true
    quantity?: true
  }

  export type BOMLineCountAggregateInputType = {
    id?: true
    bomId?: true
    productId?: true
    quantity?: true
    _all?: true
  }

  export type BOMLineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BOMLine to aggregate.
     */
    where?: BOMLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BOMLines to fetch.
     */
    orderBy?: BOMLineOrderByWithRelationInput | BOMLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BOMLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BOMLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BOMLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BOMLines
    **/
    _count?: true | BOMLineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BOMLineAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BOMLineSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BOMLineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BOMLineMaxAggregateInputType
  }

  export type GetBOMLineAggregateType<T extends BOMLineAggregateArgs> = {
        [P in keyof T & keyof AggregateBOMLine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBOMLine[P]>
      : GetScalarType<T[P], AggregateBOMLine[P]>
  }




  export type BOMLineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BOMLineWhereInput
    orderBy?: BOMLineOrderByWithAggregationInput | BOMLineOrderByWithAggregationInput[]
    by: BOMLineScalarFieldEnum[] | BOMLineScalarFieldEnum
    having?: BOMLineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BOMLineCountAggregateInputType | true
    _avg?: BOMLineAvgAggregateInputType
    _sum?: BOMLineSumAggregateInputType
    _min?: BOMLineMinAggregateInputType
    _max?: BOMLineMaxAggregateInputType
  }

  export type BOMLineGroupByOutputType = {
    id: number
    bomId: number
    productId: number
    quantity: number
    _count: BOMLineCountAggregateOutputType | null
    _avg: BOMLineAvgAggregateOutputType | null
    _sum: BOMLineSumAggregateOutputType | null
    _min: BOMLineMinAggregateOutputType | null
    _max: BOMLineMaxAggregateOutputType | null
  }

  type GetBOMLineGroupByPayload<T extends BOMLineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BOMLineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BOMLineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BOMLineGroupByOutputType[P]>
            : GetScalarType<T[P], BOMLineGroupByOutputType[P]>
        }
      >
    >


  export type BOMLineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    bomId?: boolean
    productId?: boolean
    quantity?: boolean
    bom?: boolean | BillOfMaterialDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bOMLine"]>

  export type BOMLineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    bomId?: boolean
    productId?: boolean
    quantity?: boolean
    bom?: boolean | BillOfMaterialDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bOMLine"]>

  export type BOMLineSelectScalar = {
    id?: boolean
    bomId?: boolean
    productId?: boolean
    quantity?: boolean
  }

  export type BOMLineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bom?: boolean | BillOfMaterialDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type BOMLineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bom?: boolean | BillOfMaterialDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $BOMLinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BOMLine"
    objects: {
      bom: Prisma.$BillOfMaterialPayload<ExtArgs>
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      bomId: number
      productId: number
      quantity: number
    }, ExtArgs["result"]["bOMLine"]>
    composites: {}
  }

  type BOMLineGetPayload<S extends boolean | null | undefined | BOMLineDefaultArgs> = $Result.GetResult<Prisma.$BOMLinePayload, S>

  type BOMLineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<BOMLineFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: BOMLineCountAggregateInputType | true
    }

  export interface BOMLineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BOMLine'], meta: { name: 'BOMLine' } }
    /**
     * Find zero or one BOMLine that matches the filter.
     * @param {BOMLineFindUniqueArgs} args - Arguments to find a BOMLine
     * @example
     * // Get one BOMLine
     * const bOMLine = await prisma.bOMLine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BOMLineFindUniqueArgs>(args: SelectSubset<T, BOMLineFindUniqueArgs<ExtArgs>>): Prisma__BOMLineClient<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one BOMLine that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {BOMLineFindUniqueOrThrowArgs} args - Arguments to find a BOMLine
     * @example
     * // Get one BOMLine
     * const bOMLine = await prisma.bOMLine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BOMLineFindUniqueOrThrowArgs>(args: SelectSubset<T, BOMLineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BOMLineClient<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first BOMLine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BOMLineFindFirstArgs} args - Arguments to find a BOMLine
     * @example
     * // Get one BOMLine
     * const bOMLine = await prisma.bOMLine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BOMLineFindFirstArgs>(args?: SelectSubset<T, BOMLineFindFirstArgs<ExtArgs>>): Prisma__BOMLineClient<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first BOMLine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BOMLineFindFirstOrThrowArgs} args - Arguments to find a BOMLine
     * @example
     * // Get one BOMLine
     * const bOMLine = await prisma.bOMLine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BOMLineFindFirstOrThrowArgs>(args?: SelectSubset<T, BOMLineFindFirstOrThrowArgs<ExtArgs>>): Prisma__BOMLineClient<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more BOMLines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BOMLineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BOMLines
     * const bOMLines = await prisma.bOMLine.findMany()
     * 
     * // Get first 10 BOMLines
     * const bOMLines = await prisma.bOMLine.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bOMLineWithIdOnly = await prisma.bOMLine.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BOMLineFindManyArgs>(args?: SelectSubset<T, BOMLineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a BOMLine.
     * @param {BOMLineCreateArgs} args - Arguments to create a BOMLine.
     * @example
     * // Create one BOMLine
     * const BOMLine = await prisma.bOMLine.create({
     *   data: {
     *     // ... data to create a BOMLine
     *   }
     * })
     * 
     */
    create<T extends BOMLineCreateArgs>(args: SelectSubset<T, BOMLineCreateArgs<ExtArgs>>): Prisma__BOMLineClient<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many BOMLines.
     * @param {BOMLineCreateManyArgs} args - Arguments to create many BOMLines.
     * @example
     * // Create many BOMLines
     * const bOMLine = await prisma.bOMLine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BOMLineCreateManyArgs>(args?: SelectSubset<T, BOMLineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BOMLines and returns the data saved in the database.
     * @param {BOMLineCreateManyAndReturnArgs} args - Arguments to create many BOMLines.
     * @example
     * // Create many BOMLines
     * const bOMLine = await prisma.bOMLine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BOMLines and only return the `id`
     * const bOMLineWithIdOnly = await prisma.bOMLine.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BOMLineCreateManyAndReturnArgs>(args?: SelectSubset<T, BOMLineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a BOMLine.
     * @param {BOMLineDeleteArgs} args - Arguments to delete one BOMLine.
     * @example
     * // Delete one BOMLine
     * const BOMLine = await prisma.bOMLine.delete({
     *   where: {
     *     // ... filter to delete one BOMLine
     *   }
     * })
     * 
     */
    delete<T extends BOMLineDeleteArgs>(args: SelectSubset<T, BOMLineDeleteArgs<ExtArgs>>): Prisma__BOMLineClient<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one BOMLine.
     * @param {BOMLineUpdateArgs} args - Arguments to update one BOMLine.
     * @example
     * // Update one BOMLine
     * const bOMLine = await prisma.bOMLine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BOMLineUpdateArgs>(args: SelectSubset<T, BOMLineUpdateArgs<ExtArgs>>): Prisma__BOMLineClient<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more BOMLines.
     * @param {BOMLineDeleteManyArgs} args - Arguments to filter BOMLines to delete.
     * @example
     * // Delete a few BOMLines
     * const { count } = await prisma.bOMLine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BOMLineDeleteManyArgs>(args?: SelectSubset<T, BOMLineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BOMLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BOMLineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BOMLines
     * const bOMLine = await prisma.bOMLine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BOMLineUpdateManyArgs>(args: SelectSubset<T, BOMLineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one BOMLine.
     * @param {BOMLineUpsertArgs} args - Arguments to update or create a BOMLine.
     * @example
     * // Update or create a BOMLine
     * const bOMLine = await prisma.bOMLine.upsert({
     *   create: {
     *     // ... data to create a BOMLine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BOMLine we want to update
     *   }
     * })
     */
    upsert<T extends BOMLineUpsertArgs>(args: SelectSubset<T, BOMLineUpsertArgs<ExtArgs>>): Prisma__BOMLineClient<$Result.GetResult<Prisma.$BOMLinePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of BOMLines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BOMLineCountArgs} args - Arguments to filter BOMLines to count.
     * @example
     * // Count the number of BOMLines
     * const count = await prisma.bOMLine.count({
     *   where: {
     *     // ... the filter for the BOMLines we want to count
     *   }
     * })
    **/
    count<T extends BOMLineCountArgs>(
      args?: Subset<T, BOMLineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BOMLineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BOMLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BOMLineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BOMLineAggregateArgs>(args: Subset<T, BOMLineAggregateArgs>): Prisma.PrismaPromise<GetBOMLineAggregateType<T>>

    /**
     * Group by BOMLine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BOMLineGroupByArgs} args - Group by arguments.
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
      T extends BOMLineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BOMLineGroupByArgs['orderBy'] }
        : { orderBy?: BOMLineGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BOMLineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBOMLineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BOMLine model
   */
  readonly fields: BOMLineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BOMLine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BOMLineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    bom<T extends BillOfMaterialDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BillOfMaterialDefaultArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the BOMLine model
   */ 
  interface BOMLineFieldRefs {
    readonly id: FieldRef<"BOMLine", 'Int'>
    readonly bomId: FieldRef<"BOMLine", 'Int'>
    readonly productId: FieldRef<"BOMLine", 'Int'>
    readonly quantity: FieldRef<"BOMLine", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * BOMLine findUnique
   */
  export type BOMLineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    /**
     * Filter, which BOMLine to fetch.
     */
    where: BOMLineWhereUniqueInput
  }

  /**
   * BOMLine findUniqueOrThrow
   */
  export type BOMLineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    /**
     * Filter, which BOMLine to fetch.
     */
    where: BOMLineWhereUniqueInput
  }

  /**
   * BOMLine findFirst
   */
  export type BOMLineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    /**
     * Filter, which BOMLine to fetch.
     */
    where?: BOMLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BOMLines to fetch.
     */
    orderBy?: BOMLineOrderByWithRelationInput | BOMLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BOMLines.
     */
    cursor?: BOMLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BOMLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BOMLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BOMLines.
     */
    distinct?: BOMLineScalarFieldEnum | BOMLineScalarFieldEnum[]
  }

  /**
   * BOMLine findFirstOrThrow
   */
  export type BOMLineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    /**
     * Filter, which BOMLine to fetch.
     */
    where?: BOMLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BOMLines to fetch.
     */
    orderBy?: BOMLineOrderByWithRelationInput | BOMLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BOMLines.
     */
    cursor?: BOMLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BOMLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BOMLines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BOMLines.
     */
    distinct?: BOMLineScalarFieldEnum | BOMLineScalarFieldEnum[]
  }

  /**
   * BOMLine findMany
   */
  export type BOMLineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    /**
     * Filter, which BOMLines to fetch.
     */
    where?: BOMLineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BOMLines to fetch.
     */
    orderBy?: BOMLineOrderByWithRelationInput | BOMLineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BOMLines.
     */
    cursor?: BOMLineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BOMLines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BOMLines.
     */
    skip?: number
    distinct?: BOMLineScalarFieldEnum | BOMLineScalarFieldEnum[]
  }

  /**
   * BOMLine create
   */
  export type BOMLineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    /**
     * The data needed to create a BOMLine.
     */
    data: XOR<BOMLineCreateInput, BOMLineUncheckedCreateInput>
  }

  /**
   * BOMLine createMany
   */
  export type BOMLineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BOMLines.
     */
    data: BOMLineCreateManyInput | BOMLineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BOMLine createManyAndReturn
   */
  export type BOMLineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many BOMLines.
     */
    data: BOMLineCreateManyInput | BOMLineCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BOMLine update
   */
  export type BOMLineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    /**
     * The data needed to update a BOMLine.
     */
    data: XOR<BOMLineUpdateInput, BOMLineUncheckedUpdateInput>
    /**
     * Choose, which BOMLine to update.
     */
    where: BOMLineWhereUniqueInput
  }

  /**
   * BOMLine updateMany
   */
  export type BOMLineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BOMLines.
     */
    data: XOR<BOMLineUpdateManyMutationInput, BOMLineUncheckedUpdateManyInput>
    /**
     * Filter which BOMLines to update
     */
    where?: BOMLineWhereInput
  }

  /**
   * BOMLine upsert
   */
  export type BOMLineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    /**
     * The filter to search for the BOMLine to update in case it exists.
     */
    where: BOMLineWhereUniqueInput
    /**
     * In case the BOMLine found by the `where` argument doesn't exist, create a new BOMLine with this data.
     */
    create: XOR<BOMLineCreateInput, BOMLineUncheckedCreateInput>
    /**
     * In case the BOMLine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BOMLineUpdateInput, BOMLineUncheckedUpdateInput>
  }

  /**
   * BOMLine delete
   */
  export type BOMLineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
    /**
     * Filter which BOMLine to delete.
     */
    where: BOMLineWhereUniqueInput
  }

  /**
   * BOMLine deleteMany
   */
  export type BOMLineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BOMLines to delete
     */
    where?: BOMLineWhereInput
  }

  /**
   * BOMLine without action
   */
  export type BOMLineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BOMLine
     */
    select?: BOMLineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BOMLineInclude<ExtArgs> | null
  }


  /**
   * Model ManufacturingOrder
   */

  export type AggregateManufacturingOrder = {
    _count: ManufacturingOrderCountAggregateOutputType | null
    _avg: ManufacturingOrderAvgAggregateOutputType | null
    _sum: ManufacturingOrderSumAggregateOutputType | null
    _min: ManufacturingOrderMinAggregateOutputType | null
    _max: ManufacturingOrderMaxAggregateOutputType | null
  }

  export type ManufacturingOrderAvgAggregateOutputType = {
    id: number | null
    productId: number | null
    bomId: number | null
    assignedUserId: number | null
    quantity: number | null
  }

  export type ManufacturingOrderSumAggregateOutputType = {
    id: number | null
    productId: number | null
    bomId: number | null
    assignedUserId: number | null
    quantity: number | null
  }

  export type ManufacturingOrderMinAggregateOutputType = {
    id: number | null
    reference: string | null
    productId: number | null
    bomId: number | null
    assignedUserId: number | null
    status: $Enums.ManufacturingOrderStatus | null
    quantity: number | null
    scheduledDate: Date | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ManufacturingOrderMaxAggregateOutputType = {
    id: number | null
    reference: string | null
    productId: number | null
    bomId: number | null
    assignedUserId: number | null
    status: $Enums.ManufacturingOrderStatus | null
    quantity: number | null
    scheduledDate: Date | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ManufacturingOrderCountAggregateOutputType = {
    id: number
    reference: number
    productId: number
    bomId: number
    assignedUserId: number
    status: number
    quantity: number
    scheduledDate: number
    notes: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ManufacturingOrderAvgAggregateInputType = {
    id?: true
    productId?: true
    bomId?: true
    assignedUserId?: true
    quantity?: true
  }

  export type ManufacturingOrderSumAggregateInputType = {
    id?: true
    productId?: true
    bomId?: true
    assignedUserId?: true
    quantity?: true
  }

  export type ManufacturingOrderMinAggregateInputType = {
    id?: true
    reference?: true
    productId?: true
    bomId?: true
    assignedUserId?: true
    status?: true
    quantity?: true
    scheduledDate?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ManufacturingOrderMaxAggregateInputType = {
    id?: true
    reference?: true
    productId?: true
    bomId?: true
    assignedUserId?: true
    status?: true
    quantity?: true
    scheduledDate?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ManufacturingOrderCountAggregateInputType = {
    id?: true
    reference?: true
    productId?: true
    bomId?: true
    assignedUserId?: true
    status?: true
    quantity?: true
    scheduledDate?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ManufacturingOrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ManufacturingOrder to aggregate.
     */
    where?: ManufacturingOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManufacturingOrders to fetch.
     */
    orderBy?: ManufacturingOrderOrderByWithRelationInput | ManufacturingOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ManufacturingOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManufacturingOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManufacturingOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ManufacturingOrders
    **/
    _count?: true | ManufacturingOrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ManufacturingOrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ManufacturingOrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ManufacturingOrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ManufacturingOrderMaxAggregateInputType
  }

  export type GetManufacturingOrderAggregateType<T extends ManufacturingOrderAggregateArgs> = {
        [P in keyof T & keyof AggregateManufacturingOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateManufacturingOrder[P]>
      : GetScalarType<T[P], AggregateManufacturingOrder[P]>
  }




  export type ManufacturingOrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ManufacturingOrderWhereInput
    orderBy?: ManufacturingOrderOrderByWithAggregationInput | ManufacturingOrderOrderByWithAggregationInput[]
    by: ManufacturingOrderScalarFieldEnum[] | ManufacturingOrderScalarFieldEnum
    having?: ManufacturingOrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ManufacturingOrderCountAggregateInputType | true
    _avg?: ManufacturingOrderAvgAggregateInputType
    _sum?: ManufacturingOrderSumAggregateInputType
    _min?: ManufacturingOrderMinAggregateInputType
    _max?: ManufacturingOrderMaxAggregateInputType
  }

  export type ManufacturingOrderGroupByOutputType = {
    id: number
    reference: string
    productId: number
    bomId: number | null
    assignedUserId: number
    status: $Enums.ManufacturingOrderStatus
    quantity: number
    scheduledDate: Date | null
    notes: string | null
    createdAt: Date
    updatedAt: Date
    _count: ManufacturingOrderCountAggregateOutputType | null
    _avg: ManufacturingOrderAvgAggregateOutputType | null
    _sum: ManufacturingOrderSumAggregateOutputType | null
    _min: ManufacturingOrderMinAggregateOutputType | null
    _max: ManufacturingOrderMaxAggregateOutputType | null
  }

  type GetManufacturingOrderGroupByPayload<T extends ManufacturingOrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ManufacturingOrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ManufacturingOrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ManufacturingOrderGroupByOutputType[P]>
            : GetScalarType<T[P], ManufacturingOrderGroupByOutputType[P]>
        }
      >
    >


  export type ManufacturingOrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reference?: boolean
    productId?: boolean
    bomId?: boolean
    assignedUserId?: boolean
    status?: boolean
    quantity?: boolean
    scheduledDate?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    bom?: boolean | ManufacturingOrder$bomArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["manufacturingOrder"]>

  export type ManufacturingOrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reference?: boolean
    productId?: boolean
    bomId?: boolean
    assignedUserId?: boolean
    status?: boolean
    quantity?: boolean
    scheduledDate?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
    bom?: boolean | ManufacturingOrder$bomArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["manufacturingOrder"]>

  export type ManufacturingOrderSelectScalar = {
    id?: boolean
    reference?: boolean
    productId?: boolean
    bomId?: boolean
    assignedUserId?: boolean
    status?: boolean
    quantity?: boolean
    scheduledDate?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ManufacturingOrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    bom?: boolean | ManufacturingOrder$bomArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ManufacturingOrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
    bom?: boolean | ManufacturingOrder$bomArgs<ExtArgs>
    assignedUser?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ManufacturingOrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ManufacturingOrder"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
      bom: Prisma.$BillOfMaterialPayload<ExtArgs> | null
      assignedUser: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      reference: string
      productId: number
      bomId: number | null
      assignedUserId: number
      status: $Enums.ManufacturingOrderStatus
      quantity: number
      scheduledDate: Date | null
      notes: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["manufacturingOrder"]>
    composites: {}
  }

  type ManufacturingOrderGetPayload<S extends boolean | null | undefined | ManufacturingOrderDefaultArgs> = $Result.GetResult<Prisma.$ManufacturingOrderPayload, S>

  type ManufacturingOrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ManufacturingOrderFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ManufacturingOrderCountAggregateInputType | true
    }

  export interface ManufacturingOrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ManufacturingOrder'], meta: { name: 'ManufacturingOrder' } }
    /**
     * Find zero or one ManufacturingOrder that matches the filter.
     * @param {ManufacturingOrderFindUniqueArgs} args - Arguments to find a ManufacturingOrder
     * @example
     * // Get one ManufacturingOrder
     * const manufacturingOrder = await prisma.manufacturingOrder.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ManufacturingOrderFindUniqueArgs>(args: SelectSubset<T, ManufacturingOrderFindUniqueArgs<ExtArgs>>): Prisma__ManufacturingOrderClient<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ManufacturingOrder that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ManufacturingOrderFindUniqueOrThrowArgs} args - Arguments to find a ManufacturingOrder
     * @example
     * // Get one ManufacturingOrder
     * const manufacturingOrder = await prisma.manufacturingOrder.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ManufacturingOrderFindUniqueOrThrowArgs>(args: SelectSubset<T, ManufacturingOrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ManufacturingOrderClient<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ManufacturingOrder that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManufacturingOrderFindFirstArgs} args - Arguments to find a ManufacturingOrder
     * @example
     * // Get one ManufacturingOrder
     * const manufacturingOrder = await prisma.manufacturingOrder.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ManufacturingOrderFindFirstArgs>(args?: SelectSubset<T, ManufacturingOrderFindFirstArgs<ExtArgs>>): Prisma__ManufacturingOrderClient<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ManufacturingOrder that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManufacturingOrderFindFirstOrThrowArgs} args - Arguments to find a ManufacturingOrder
     * @example
     * // Get one ManufacturingOrder
     * const manufacturingOrder = await prisma.manufacturingOrder.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ManufacturingOrderFindFirstOrThrowArgs>(args?: SelectSubset<T, ManufacturingOrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__ManufacturingOrderClient<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ManufacturingOrders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManufacturingOrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ManufacturingOrders
     * const manufacturingOrders = await prisma.manufacturingOrder.findMany()
     * 
     * // Get first 10 ManufacturingOrders
     * const manufacturingOrders = await prisma.manufacturingOrder.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const manufacturingOrderWithIdOnly = await prisma.manufacturingOrder.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ManufacturingOrderFindManyArgs>(args?: SelectSubset<T, ManufacturingOrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ManufacturingOrder.
     * @param {ManufacturingOrderCreateArgs} args - Arguments to create a ManufacturingOrder.
     * @example
     * // Create one ManufacturingOrder
     * const ManufacturingOrder = await prisma.manufacturingOrder.create({
     *   data: {
     *     // ... data to create a ManufacturingOrder
     *   }
     * })
     * 
     */
    create<T extends ManufacturingOrderCreateArgs>(args: SelectSubset<T, ManufacturingOrderCreateArgs<ExtArgs>>): Prisma__ManufacturingOrderClient<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ManufacturingOrders.
     * @param {ManufacturingOrderCreateManyArgs} args - Arguments to create many ManufacturingOrders.
     * @example
     * // Create many ManufacturingOrders
     * const manufacturingOrder = await prisma.manufacturingOrder.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ManufacturingOrderCreateManyArgs>(args?: SelectSubset<T, ManufacturingOrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ManufacturingOrders and returns the data saved in the database.
     * @param {ManufacturingOrderCreateManyAndReturnArgs} args - Arguments to create many ManufacturingOrders.
     * @example
     * // Create many ManufacturingOrders
     * const manufacturingOrder = await prisma.manufacturingOrder.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ManufacturingOrders and only return the `id`
     * const manufacturingOrderWithIdOnly = await prisma.manufacturingOrder.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ManufacturingOrderCreateManyAndReturnArgs>(args?: SelectSubset<T, ManufacturingOrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ManufacturingOrder.
     * @param {ManufacturingOrderDeleteArgs} args - Arguments to delete one ManufacturingOrder.
     * @example
     * // Delete one ManufacturingOrder
     * const ManufacturingOrder = await prisma.manufacturingOrder.delete({
     *   where: {
     *     // ... filter to delete one ManufacturingOrder
     *   }
     * })
     * 
     */
    delete<T extends ManufacturingOrderDeleteArgs>(args: SelectSubset<T, ManufacturingOrderDeleteArgs<ExtArgs>>): Prisma__ManufacturingOrderClient<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ManufacturingOrder.
     * @param {ManufacturingOrderUpdateArgs} args - Arguments to update one ManufacturingOrder.
     * @example
     * // Update one ManufacturingOrder
     * const manufacturingOrder = await prisma.manufacturingOrder.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ManufacturingOrderUpdateArgs>(args: SelectSubset<T, ManufacturingOrderUpdateArgs<ExtArgs>>): Prisma__ManufacturingOrderClient<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ManufacturingOrders.
     * @param {ManufacturingOrderDeleteManyArgs} args - Arguments to filter ManufacturingOrders to delete.
     * @example
     * // Delete a few ManufacturingOrders
     * const { count } = await prisma.manufacturingOrder.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ManufacturingOrderDeleteManyArgs>(args?: SelectSubset<T, ManufacturingOrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ManufacturingOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManufacturingOrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ManufacturingOrders
     * const manufacturingOrder = await prisma.manufacturingOrder.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ManufacturingOrderUpdateManyArgs>(args: SelectSubset<T, ManufacturingOrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ManufacturingOrder.
     * @param {ManufacturingOrderUpsertArgs} args - Arguments to update or create a ManufacturingOrder.
     * @example
     * // Update or create a ManufacturingOrder
     * const manufacturingOrder = await prisma.manufacturingOrder.upsert({
     *   create: {
     *     // ... data to create a ManufacturingOrder
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ManufacturingOrder we want to update
     *   }
     * })
     */
    upsert<T extends ManufacturingOrderUpsertArgs>(args: SelectSubset<T, ManufacturingOrderUpsertArgs<ExtArgs>>): Prisma__ManufacturingOrderClient<$Result.GetResult<Prisma.$ManufacturingOrderPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ManufacturingOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManufacturingOrderCountArgs} args - Arguments to filter ManufacturingOrders to count.
     * @example
     * // Count the number of ManufacturingOrders
     * const count = await prisma.manufacturingOrder.count({
     *   where: {
     *     // ... the filter for the ManufacturingOrders we want to count
     *   }
     * })
    **/
    count<T extends ManufacturingOrderCountArgs>(
      args?: Subset<T, ManufacturingOrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ManufacturingOrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ManufacturingOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManufacturingOrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ManufacturingOrderAggregateArgs>(args: Subset<T, ManufacturingOrderAggregateArgs>): Prisma.PrismaPromise<GetManufacturingOrderAggregateType<T>>

    /**
     * Group by ManufacturingOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ManufacturingOrderGroupByArgs} args - Group by arguments.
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
      T extends ManufacturingOrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ManufacturingOrderGroupByArgs['orderBy'] }
        : { orderBy?: ManufacturingOrderGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ManufacturingOrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetManufacturingOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ManufacturingOrder model
   */
  readonly fields: ManufacturingOrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ManufacturingOrder.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ManufacturingOrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    bom<T extends ManufacturingOrder$bomArgs<ExtArgs> = {}>(args?: Subset<T, ManufacturingOrder$bomArgs<ExtArgs>>): Prisma__BillOfMaterialClient<$Result.GetResult<Prisma.$BillOfMaterialPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    assignedUser<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the ManufacturingOrder model
   */ 
  interface ManufacturingOrderFieldRefs {
    readonly id: FieldRef<"ManufacturingOrder", 'Int'>
    readonly reference: FieldRef<"ManufacturingOrder", 'String'>
    readonly productId: FieldRef<"ManufacturingOrder", 'Int'>
    readonly bomId: FieldRef<"ManufacturingOrder", 'Int'>
    readonly assignedUserId: FieldRef<"ManufacturingOrder", 'Int'>
    readonly status: FieldRef<"ManufacturingOrder", 'ManufacturingOrderStatus'>
    readonly quantity: FieldRef<"ManufacturingOrder", 'Int'>
    readonly scheduledDate: FieldRef<"ManufacturingOrder", 'DateTime'>
    readonly notes: FieldRef<"ManufacturingOrder", 'String'>
    readonly createdAt: FieldRef<"ManufacturingOrder", 'DateTime'>
    readonly updatedAt: FieldRef<"ManufacturingOrder", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ManufacturingOrder findUnique
   */
  export type ManufacturingOrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    /**
     * Filter, which ManufacturingOrder to fetch.
     */
    where: ManufacturingOrderWhereUniqueInput
  }

  /**
   * ManufacturingOrder findUniqueOrThrow
   */
  export type ManufacturingOrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    /**
     * Filter, which ManufacturingOrder to fetch.
     */
    where: ManufacturingOrderWhereUniqueInput
  }

  /**
   * ManufacturingOrder findFirst
   */
  export type ManufacturingOrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    /**
     * Filter, which ManufacturingOrder to fetch.
     */
    where?: ManufacturingOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManufacturingOrders to fetch.
     */
    orderBy?: ManufacturingOrderOrderByWithRelationInput | ManufacturingOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ManufacturingOrders.
     */
    cursor?: ManufacturingOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManufacturingOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManufacturingOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ManufacturingOrders.
     */
    distinct?: ManufacturingOrderScalarFieldEnum | ManufacturingOrderScalarFieldEnum[]
  }

  /**
   * ManufacturingOrder findFirstOrThrow
   */
  export type ManufacturingOrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    /**
     * Filter, which ManufacturingOrder to fetch.
     */
    where?: ManufacturingOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManufacturingOrders to fetch.
     */
    orderBy?: ManufacturingOrderOrderByWithRelationInput | ManufacturingOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ManufacturingOrders.
     */
    cursor?: ManufacturingOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManufacturingOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManufacturingOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ManufacturingOrders.
     */
    distinct?: ManufacturingOrderScalarFieldEnum | ManufacturingOrderScalarFieldEnum[]
  }

  /**
   * ManufacturingOrder findMany
   */
  export type ManufacturingOrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    /**
     * Filter, which ManufacturingOrders to fetch.
     */
    where?: ManufacturingOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ManufacturingOrders to fetch.
     */
    orderBy?: ManufacturingOrderOrderByWithRelationInput | ManufacturingOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ManufacturingOrders.
     */
    cursor?: ManufacturingOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ManufacturingOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ManufacturingOrders.
     */
    skip?: number
    distinct?: ManufacturingOrderScalarFieldEnum | ManufacturingOrderScalarFieldEnum[]
  }

  /**
   * ManufacturingOrder create
   */
  export type ManufacturingOrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    /**
     * The data needed to create a ManufacturingOrder.
     */
    data: XOR<ManufacturingOrderCreateInput, ManufacturingOrderUncheckedCreateInput>
  }

  /**
   * ManufacturingOrder createMany
   */
  export type ManufacturingOrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ManufacturingOrders.
     */
    data: ManufacturingOrderCreateManyInput | ManufacturingOrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ManufacturingOrder createManyAndReturn
   */
  export type ManufacturingOrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ManufacturingOrders.
     */
    data: ManufacturingOrderCreateManyInput | ManufacturingOrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ManufacturingOrder update
   */
  export type ManufacturingOrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    /**
     * The data needed to update a ManufacturingOrder.
     */
    data: XOR<ManufacturingOrderUpdateInput, ManufacturingOrderUncheckedUpdateInput>
    /**
     * Choose, which ManufacturingOrder to update.
     */
    where: ManufacturingOrderWhereUniqueInput
  }

  /**
   * ManufacturingOrder updateMany
   */
  export type ManufacturingOrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ManufacturingOrders.
     */
    data: XOR<ManufacturingOrderUpdateManyMutationInput, ManufacturingOrderUncheckedUpdateManyInput>
    /**
     * Filter which ManufacturingOrders to update
     */
    where?: ManufacturingOrderWhereInput
  }

  /**
   * ManufacturingOrder upsert
   */
  export type ManufacturingOrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    /**
     * The filter to search for the ManufacturingOrder to update in case it exists.
     */
    where: ManufacturingOrderWhereUniqueInput
    /**
     * In case the ManufacturingOrder found by the `where` argument doesn't exist, create a new ManufacturingOrder with this data.
     */
    create: XOR<ManufacturingOrderCreateInput, ManufacturingOrderUncheckedCreateInput>
    /**
     * In case the ManufacturingOrder was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ManufacturingOrderUpdateInput, ManufacturingOrderUncheckedUpdateInput>
  }

  /**
   * ManufacturingOrder delete
   */
  export type ManufacturingOrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
    /**
     * Filter which ManufacturingOrder to delete.
     */
    where: ManufacturingOrderWhereUniqueInput
  }

  /**
   * ManufacturingOrder deleteMany
   */
  export type ManufacturingOrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ManufacturingOrders to delete
     */
    where?: ManufacturingOrderWhereInput
  }

  /**
   * ManufacturingOrder.bom
   */
  export type ManufacturingOrder$bomArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillOfMaterial
     */
    select?: BillOfMaterialSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillOfMaterialInclude<ExtArgs> | null
    where?: BillOfMaterialWhereInput
  }

  /**
   * ManufacturingOrder without action
   */
  export type ManufacturingOrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ManufacturingOrder
     */
    select?: ManufacturingOrderSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ManufacturingOrderInclude<ExtArgs> | null
  }


  /**
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _avg: AuditLogAvgAggregateOutputType | null
    _sum: AuditLogSumAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogAvgAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type AuditLogSumAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type AuditLogMinAggregateOutputType = {
    id: number | null
    userId: number | null
    action: string | null
    module: string | null
    reference: string | null
    details: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    action: string | null
    module: string | null
    reference: string | null
    details: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    id: number
    userId: number
    action: number
    module: number
    reference: number
    details: number
    createdAt: number
    _all: number
  }


  export type AuditLogAvgAggregateInputType = {
    id?: true
    userId?: true
  }

  export type AuditLogSumAggregateInputType = {
    id?: true
    userId?: true
  }

  export type AuditLogMinAggregateInputType = {
    id?: true
    userId?: true
    action?: true
    module?: true
    reference?: true
    details?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    id?: true
    userId?: true
    action?: true
    module?: true
    reference?: true
    details?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    id?: true
    userId?: true
    action?: true
    module?: true
    reference?: true
    details?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AuditLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AuditLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _avg?: AuditLogAvgAggregateInputType
    _sum?: AuditLogSumAggregateInputType
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    id: number
    userId: number
    action: string
    module: string
    reference: string | null
    details: string | null
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _avg: AuditLogAvgAggregateOutputType | null
    _sum: AuditLogSumAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    action?: boolean
    module?: boolean
    reference?: boolean
    details?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    action?: boolean
    module?: boolean
    reference?: boolean
    details?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectScalar = {
    id?: boolean
    userId?: boolean
    action?: boolean
    module?: boolean
    reference?: boolean
    details?: boolean
    createdAt?: boolean
  }

  export type AuditLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AuditLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      action: string
      module: string
      reference: string | null
      details: string | null
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditLogs and returns the data saved in the database.
     * @param {AuditLogCreateManyAndReturnArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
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
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the AuditLog model
   */ 
  interface AuditLogFieldRefs {
    readonly id: FieldRef<"AuditLog", 'Int'>
    readonly userId: FieldRef<"AuditLog", 'Int'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly module: FieldRef<"AuditLog", 'String'>
    readonly reference: FieldRef<"AuditLog", 'String'>
    readonly details: FieldRef<"AuditLog", 'String'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditLog createManyAndReturn
   */
  export type AuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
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


  export const UserScalarFieldEnum: {
    id: 'id',
    loginId: 'loginId',
    email: 'email',
    password: 'password',
    name: 'name',
    role: 'role',
    otpCode: 'otpCode',
    otpExpires: 'otpExpires',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ProductScalarFieldEnum: {
    id: 'id',
    sku: 'sku',
    name: 'name',
    description: 'description',
    price: 'price',
    procurementType: 'procurementType',
    onHandQty: 'onHandQty',
    reservedQty: 'reservedQty',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const ContactScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    phone: 'phone',
    type: 'type',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ContactScalarFieldEnum = (typeof ContactScalarFieldEnum)[keyof typeof ContactScalarFieldEnum]


  export const SaleOrderScalarFieldEnum: {
    id: 'id',
    reference: 'reference',
    contactId: 'contactId',
    assignedUserId: 'assignedUserId',
    status: 'status',
    orderDate: 'orderDate',
    deliveryDate: 'deliveryDate',
    notes: 'notes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SaleOrderScalarFieldEnum = (typeof SaleOrderScalarFieldEnum)[keyof typeof SaleOrderScalarFieldEnum]


  export const SaleOrderLineScalarFieldEnum: {
    id: 'id',
    saleOrderId: 'saleOrderId',
    productId: 'productId',
    quantity: 'quantity',
    deliveredQty: 'deliveredQty',
    unitPrice: 'unitPrice'
  };

  export type SaleOrderLineScalarFieldEnum = (typeof SaleOrderLineScalarFieldEnum)[keyof typeof SaleOrderLineScalarFieldEnum]


  export const PurchaseOrderScalarFieldEnum: {
    id: 'id',
    reference: 'reference',
    contactId: 'contactId',
    assignedUserId: 'assignedUserId',
    status: 'status',
    orderDate: 'orderDate',
    receiveDate: 'receiveDate',
    notes: 'notes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PurchaseOrderScalarFieldEnum = (typeof PurchaseOrderScalarFieldEnum)[keyof typeof PurchaseOrderScalarFieldEnum]


  export const PurchaseOrderLineScalarFieldEnum: {
    id: 'id',
    purchaseOrderId: 'purchaseOrderId',
    productId: 'productId',
    quantity: 'quantity',
    receivedQty: 'receivedQty',
    unitPrice: 'unitPrice'
  };

  export type PurchaseOrderLineScalarFieldEnum = (typeof PurchaseOrderLineScalarFieldEnum)[keyof typeof PurchaseOrderLineScalarFieldEnum]


  export const BillOfMaterialScalarFieldEnum: {
    id: 'id',
    name: 'name',
    productId: 'productId',
    quantity: 'quantity',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type BillOfMaterialScalarFieldEnum = (typeof BillOfMaterialScalarFieldEnum)[keyof typeof BillOfMaterialScalarFieldEnum]


  export const BOMLineScalarFieldEnum: {
    id: 'id',
    bomId: 'bomId',
    productId: 'productId',
    quantity: 'quantity'
  };

  export type BOMLineScalarFieldEnum = (typeof BOMLineScalarFieldEnum)[keyof typeof BOMLineScalarFieldEnum]


  export const ManufacturingOrderScalarFieldEnum: {
    id: 'id',
    reference: 'reference',
    productId: 'productId',
    bomId: 'bomId',
    assignedUserId: 'assignedUserId',
    status: 'status',
    quantity: 'quantity',
    scheduledDate: 'scheduledDate',
    notes: 'notes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ManufacturingOrderScalarFieldEnum = (typeof ManufacturingOrderScalarFieldEnum)[keyof typeof ManufacturingOrderScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    action: 'action',
    module: 'module',
    reference: 'reference',
    details: 'details',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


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
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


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
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'ProcurementType'
   */
  export type EnumProcurementTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProcurementType'>
    


  /**
   * Reference to a field of type 'ProcurementType[]'
   */
  export type ListEnumProcurementTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProcurementType[]'>
    


  /**
   * Reference to a field of type 'SaleOrderStatus'
   */
  export type EnumSaleOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SaleOrderStatus'>
    


  /**
   * Reference to a field of type 'SaleOrderStatus[]'
   */
  export type ListEnumSaleOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SaleOrderStatus[]'>
    


  /**
   * Reference to a field of type 'PurchaseOrderStatus'
   */
  export type EnumPurchaseOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PurchaseOrderStatus'>
    


  /**
   * Reference to a field of type 'PurchaseOrderStatus[]'
   */
  export type ListEnumPurchaseOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PurchaseOrderStatus[]'>
    


  /**
   * Reference to a field of type 'ManufacturingOrderStatus'
   */
  export type EnumManufacturingOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ManufacturingOrderStatus'>
    


  /**
   * Reference to a field of type 'ManufacturingOrderStatus[]'
   */
  export type ListEnumManufacturingOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ManufacturingOrderStatus[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    loginId?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    otpCode?: StringNullableFilter<"User"> | string | null
    otpExpires?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    assignedSaleOrders?: SaleOrderListRelationFilter
    assignedPurchaseOrders?: PurchaseOrderListRelationFilter
    assignedManufacturingOrders?: ManufacturingOrderListRelationFilter
    auditLogs?: AuditLogListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    loginId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    otpCode?: SortOrderInput | SortOrder
    otpExpires?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    assignedSaleOrders?: SaleOrderOrderByRelationAggregateInput
    assignedPurchaseOrders?: PurchaseOrderOrderByRelationAggregateInput
    assignedManufacturingOrders?: ManufacturingOrderOrderByRelationAggregateInput
    auditLogs?: AuditLogOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    loginId?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    otpCode?: StringNullableFilter<"User"> | string | null
    otpExpires?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    assignedSaleOrders?: SaleOrderListRelationFilter
    assignedPurchaseOrders?: PurchaseOrderListRelationFilter
    assignedManufacturingOrders?: ManufacturingOrderListRelationFilter
    auditLogs?: AuditLogListRelationFilter
  }, "id" | "loginId" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    loginId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    otpCode?: SortOrderInput | SortOrder
    otpExpires?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    loginId?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
    otpCode?: StringNullableWithAggregatesFilter<"User"> | string | null
    otpExpires?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    id?: IntFilter<"Product"> | number
    sku?: StringFilter<"Product"> | string
    name?: StringFilter<"Product"> | string
    description?: StringNullableFilter<"Product"> | string | null
    price?: FloatFilter<"Product"> | number
    procurementType?: EnumProcurementTypeFilter<"Product"> | $Enums.ProcurementType
    onHandQty?: IntFilter<"Product"> | number
    reservedQty?: IntFilter<"Product"> | number
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    saleOrderLines?: SaleOrderLineListRelationFilter
    purchaseOrderLines?: PurchaseOrderLineListRelationFilter
    boms?: BillOfMaterialListRelationFilter
    bomLines?: BOMLineListRelationFilter
    manufacturingOrders?: ManufacturingOrderListRelationFilter
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrder
    procurementType?: SortOrder
    onHandQty?: SortOrder
    reservedQty?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    saleOrderLines?: SaleOrderLineOrderByRelationAggregateInput
    purchaseOrderLines?: PurchaseOrderLineOrderByRelationAggregateInput
    boms?: BillOfMaterialOrderByRelationAggregateInput
    bomLines?: BOMLineOrderByRelationAggregateInput
    manufacturingOrders?: ManufacturingOrderOrderByRelationAggregateInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    sku?: string
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    name?: StringFilter<"Product"> | string
    description?: StringNullableFilter<"Product"> | string | null
    price?: FloatFilter<"Product"> | number
    procurementType?: EnumProcurementTypeFilter<"Product"> | $Enums.ProcurementType
    onHandQty?: IntFilter<"Product"> | number
    reservedQty?: IntFilter<"Product"> | number
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    saleOrderLines?: SaleOrderLineListRelationFilter
    purchaseOrderLines?: PurchaseOrderLineListRelationFilter
    boms?: BillOfMaterialListRelationFilter
    bomLines?: BOMLineListRelationFilter
    manufacturingOrders?: ManufacturingOrderListRelationFilter
  }, "id" | "sku">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrder
    procurementType?: SortOrder
    onHandQty?: SortOrder
    reservedQty?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Product"> | number
    sku?: StringWithAggregatesFilter<"Product"> | string
    name?: StringWithAggregatesFilter<"Product"> | string
    description?: StringNullableWithAggregatesFilter<"Product"> | string | null
    price?: FloatWithAggregatesFilter<"Product"> | number
    procurementType?: EnumProcurementTypeWithAggregatesFilter<"Product"> | $Enums.ProcurementType
    onHandQty?: IntWithAggregatesFilter<"Product"> | number
    reservedQty?: IntWithAggregatesFilter<"Product"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
  }

  export type ContactWhereInput = {
    AND?: ContactWhereInput | ContactWhereInput[]
    OR?: ContactWhereInput[]
    NOT?: ContactWhereInput | ContactWhereInput[]
    id?: IntFilter<"Contact"> | number
    name?: StringFilter<"Contact"> | string
    email?: StringNullableFilter<"Contact"> | string | null
    phone?: StringNullableFilter<"Contact"> | string | null
    type?: StringFilter<"Contact"> | string
    createdAt?: DateTimeFilter<"Contact"> | Date | string
    updatedAt?: DateTimeFilter<"Contact"> | Date | string
    saleOrders?: SaleOrderListRelationFilter
    purchaseOrders?: PurchaseOrderListRelationFilter
  }

  export type ContactOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    saleOrders?: SaleOrderOrderByRelationAggregateInput
    purchaseOrders?: PurchaseOrderOrderByRelationAggregateInput
  }

  export type ContactWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ContactWhereInput | ContactWhereInput[]
    OR?: ContactWhereInput[]
    NOT?: ContactWhereInput | ContactWhereInput[]
    name?: StringFilter<"Contact"> | string
    email?: StringNullableFilter<"Contact"> | string | null
    phone?: StringNullableFilter<"Contact"> | string | null
    type?: StringFilter<"Contact"> | string
    createdAt?: DateTimeFilter<"Contact"> | Date | string
    updatedAt?: DateTimeFilter<"Contact"> | Date | string
    saleOrders?: SaleOrderListRelationFilter
    purchaseOrders?: PurchaseOrderListRelationFilter
  }, "id">

  export type ContactOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ContactCountOrderByAggregateInput
    _avg?: ContactAvgOrderByAggregateInput
    _max?: ContactMaxOrderByAggregateInput
    _min?: ContactMinOrderByAggregateInput
    _sum?: ContactSumOrderByAggregateInput
  }

  export type ContactScalarWhereWithAggregatesInput = {
    AND?: ContactScalarWhereWithAggregatesInput | ContactScalarWhereWithAggregatesInput[]
    OR?: ContactScalarWhereWithAggregatesInput[]
    NOT?: ContactScalarWhereWithAggregatesInput | ContactScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Contact"> | number
    name?: StringWithAggregatesFilter<"Contact"> | string
    email?: StringNullableWithAggregatesFilter<"Contact"> | string | null
    phone?: StringNullableWithAggregatesFilter<"Contact"> | string | null
    type?: StringWithAggregatesFilter<"Contact"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Contact"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Contact"> | Date | string
  }

  export type SaleOrderWhereInput = {
    AND?: SaleOrderWhereInput | SaleOrderWhereInput[]
    OR?: SaleOrderWhereInput[]
    NOT?: SaleOrderWhereInput | SaleOrderWhereInput[]
    id?: IntFilter<"SaleOrder"> | number
    reference?: StringFilter<"SaleOrder"> | string
    contactId?: IntFilter<"SaleOrder"> | number
    assignedUserId?: IntFilter<"SaleOrder"> | number
    status?: EnumSaleOrderStatusFilter<"SaleOrder"> | $Enums.SaleOrderStatus
    orderDate?: DateTimeFilter<"SaleOrder"> | Date | string
    deliveryDate?: DateTimeNullableFilter<"SaleOrder"> | Date | string | null
    notes?: StringNullableFilter<"SaleOrder"> | string | null
    createdAt?: DateTimeFilter<"SaleOrder"> | Date | string
    updatedAt?: DateTimeFilter<"SaleOrder"> | Date | string
    contact?: XOR<ContactRelationFilter, ContactWhereInput>
    assignedUser?: XOR<UserRelationFilter, UserWhereInput>
    lines?: SaleOrderLineListRelationFilter
  }

  export type SaleOrderOrderByWithRelationInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    deliveryDate?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    contact?: ContactOrderByWithRelationInput
    assignedUser?: UserOrderByWithRelationInput
    lines?: SaleOrderLineOrderByRelationAggregateInput
  }

  export type SaleOrderWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    reference?: string
    AND?: SaleOrderWhereInput | SaleOrderWhereInput[]
    OR?: SaleOrderWhereInput[]
    NOT?: SaleOrderWhereInput | SaleOrderWhereInput[]
    contactId?: IntFilter<"SaleOrder"> | number
    assignedUserId?: IntFilter<"SaleOrder"> | number
    status?: EnumSaleOrderStatusFilter<"SaleOrder"> | $Enums.SaleOrderStatus
    orderDate?: DateTimeFilter<"SaleOrder"> | Date | string
    deliveryDate?: DateTimeNullableFilter<"SaleOrder"> | Date | string | null
    notes?: StringNullableFilter<"SaleOrder"> | string | null
    createdAt?: DateTimeFilter<"SaleOrder"> | Date | string
    updatedAt?: DateTimeFilter<"SaleOrder"> | Date | string
    contact?: XOR<ContactRelationFilter, ContactWhereInput>
    assignedUser?: XOR<UserRelationFilter, UserWhereInput>
    lines?: SaleOrderLineListRelationFilter
  }, "id" | "reference">

  export type SaleOrderOrderByWithAggregationInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    deliveryDate?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SaleOrderCountOrderByAggregateInput
    _avg?: SaleOrderAvgOrderByAggregateInput
    _max?: SaleOrderMaxOrderByAggregateInput
    _min?: SaleOrderMinOrderByAggregateInput
    _sum?: SaleOrderSumOrderByAggregateInput
  }

  export type SaleOrderScalarWhereWithAggregatesInput = {
    AND?: SaleOrderScalarWhereWithAggregatesInput | SaleOrderScalarWhereWithAggregatesInput[]
    OR?: SaleOrderScalarWhereWithAggregatesInput[]
    NOT?: SaleOrderScalarWhereWithAggregatesInput | SaleOrderScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SaleOrder"> | number
    reference?: StringWithAggregatesFilter<"SaleOrder"> | string
    contactId?: IntWithAggregatesFilter<"SaleOrder"> | number
    assignedUserId?: IntWithAggregatesFilter<"SaleOrder"> | number
    status?: EnumSaleOrderStatusWithAggregatesFilter<"SaleOrder"> | $Enums.SaleOrderStatus
    orderDate?: DateTimeWithAggregatesFilter<"SaleOrder"> | Date | string
    deliveryDate?: DateTimeNullableWithAggregatesFilter<"SaleOrder"> | Date | string | null
    notes?: StringNullableWithAggregatesFilter<"SaleOrder"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"SaleOrder"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SaleOrder"> | Date | string
  }

  export type SaleOrderLineWhereInput = {
    AND?: SaleOrderLineWhereInput | SaleOrderLineWhereInput[]
    OR?: SaleOrderLineWhereInput[]
    NOT?: SaleOrderLineWhereInput | SaleOrderLineWhereInput[]
    id?: IntFilter<"SaleOrderLine"> | number
    saleOrderId?: IntFilter<"SaleOrderLine"> | number
    productId?: IntFilter<"SaleOrderLine"> | number
    quantity?: IntFilter<"SaleOrderLine"> | number
    deliveredQty?: IntFilter<"SaleOrderLine"> | number
    unitPrice?: FloatFilter<"SaleOrderLine"> | number
    saleOrder?: XOR<SaleOrderRelationFilter, SaleOrderWhereInput>
    product?: XOR<ProductRelationFilter, ProductWhereInput>
  }

  export type SaleOrderLineOrderByWithRelationInput = {
    id?: SortOrder
    saleOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    deliveredQty?: SortOrder
    unitPrice?: SortOrder
    saleOrder?: SaleOrderOrderByWithRelationInput
    product?: ProductOrderByWithRelationInput
  }

  export type SaleOrderLineWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SaleOrderLineWhereInput | SaleOrderLineWhereInput[]
    OR?: SaleOrderLineWhereInput[]
    NOT?: SaleOrderLineWhereInput | SaleOrderLineWhereInput[]
    saleOrderId?: IntFilter<"SaleOrderLine"> | number
    productId?: IntFilter<"SaleOrderLine"> | number
    quantity?: IntFilter<"SaleOrderLine"> | number
    deliveredQty?: IntFilter<"SaleOrderLine"> | number
    unitPrice?: FloatFilter<"SaleOrderLine"> | number
    saleOrder?: XOR<SaleOrderRelationFilter, SaleOrderWhereInput>
    product?: XOR<ProductRelationFilter, ProductWhereInput>
  }, "id">

  export type SaleOrderLineOrderByWithAggregationInput = {
    id?: SortOrder
    saleOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    deliveredQty?: SortOrder
    unitPrice?: SortOrder
    _count?: SaleOrderLineCountOrderByAggregateInput
    _avg?: SaleOrderLineAvgOrderByAggregateInput
    _max?: SaleOrderLineMaxOrderByAggregateInput
    _min?: SaleOrderLineMinOrderByAggregateInput
    _sum?: SaleOrderLineSumOrderByAggregateInput
  }

  export type SaleOrderLineScalarWhereWithAggregatesInput = {
    AND?: SaleOrderLineScalarWhereWithAggregatesInput | SaleOrderLineScalarWhereWithAggregatesInput[]
    OR?: SaleOrderLineScalarWhereWithAggregatesInput[]
    NOT?: SaleOrderLineScalarWhereWithAggregatesInput | SaleOrderLineScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SaleOrderLine"> | number
    saleOrderId?: IntWithAggregatesFilter<"SaleOrderLine"> | number
    productId?: IntWithAggregatesFilter<"SaleOrderLine"> | number
    quantity?: IntWithAggregatesFilter<"SaleOrderLine"> | number
    deliveredQty?: IntWithAggregatesFilter<"SaleOrderLine"> | number
    unitPrice?: FloatWithAggregatesFilter<"SaleOrderLine"> | number
  }

  export type PurchaseOrderWhereInput = {
    AND?: PurchaseOrderWhereInput | PurchaseOrderWhereInput[]
    OR?: PurchaseOrderWhereInput[]
    NOT?: PurchaseOrderWhereInput | PurchaseOrderWhereInput[]
    id?: IntFilter<"PurchaseOrder"> | number
    reference?: StringFilter<"PurchaseOrder"> | string
    contactId?: IntFilter<"PurchaseOrder"> | number
    assignedUserId?: IntFilter<"PurchaseOrder"> | number
    status?: EnumPurchaseOrderStatusFilter<"PurchaseOrder"> | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFilter<"PurchaseOrder"> | Date | string
    receiveDate?: DateTimeNullableFilter<"PurchaseOrder"> | Date | string | null
    notes?: StringNullableFilter<"PurchaseOrder"> | string | null
    createdAt?: DateTimeFilter<"PurchaseOrder"> | Date | string
    updatedAt?: DateTimeFilter<"PurchaseOrder"> | Date | string
    contact?: XOR<ContactRelationFilter, ContactWhereInput>
    assignedUser?: XOR<UserRelationFilter, UserWhereInput>
    lines?: PurchaseOrderLineListRelationFilter
  }

  export type PurchaseOrderOrderByWithRelationInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    receiveDate?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    contact?: ContactOrderByWithRelationInput
    assignedUser?: UserOrderByWithRelationInput
    lines?: PurchaseOrderLineOrderByRelationAggregateInput
  }

  export type PurchaseOrderWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    reference?: string
    AND?: PurchaseOrderWhereInput | PurchaseOrderWhereInput[]
    OR?: PurchaseOrderWhereInput[]
    NOT?: PurchaseOrderWhereInput | PurchaseOrderWhereInput[]
    contactId?: IntFilter<"PurchaseOrder"> | number
    assignedUserId?: IntFilter<"PurchaseOrder"> | number
    status?: EnumPurchaseOrderStatusFilter<"PurchaseOrder"> | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFilter<"PurchaseOrder"> | Date | string
    receiveDate?: DateTimeNullableFilter<"PurchaseOrder"> | Date | string | null
    notes?: StringNullableFilter<"PurchaseOrder"> | string | null
    createdAt?: DateTimeFilter<"PurchaseOrder"> | Date | string
    updatedAt?: DateTimeFilter<"PurchaseOrder"> | Date | string
    contact?: XOR<ContactRelationFilter, ContactWhereInput>
    assignedUser?: XOR<UserRelationFilter, UserWhereInput>
    lines?: PurchaseOrderLineListRelationFilter
  }, "id" | "reference">

  export type PurchaseOrderOrderByWithAggregationInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    receiveDate?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PurchaseOrderCountOrderByAggregateInput
    _avg?: PurchaseOrderAvgOrderByAggregateInput
    _max?: PurchaseOrderMaxOrderByAggregateInput
    _min?: PurchaseOrderMinOrderByAggregateInput
    _sum?: PurchaseOrderSumOrderByAggregateInput
  }

  export type PurchaseOrderScalarWhereWithAggregatesInput = {
    AND?: PurchaseOrderScalarWhereWithAggregatesInput | PurchaseOrderScalarWhereWithAggregatesInput[]
    OR?: PurchaseOrderScalarWhereWithAggregatesInput[]
    NOT?: PurchaseOrderScalarWhereWithAggregatesInput | PurchaseOrderScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PurchaseOrder"> | number
    reference?: StringWithAggregatesFilter<"PurchaseOrder"> | string
    contactId?: IntWithAggregatesFilter<"PurchaseOrder"> | number
    assignedUserId?: IntWithAggregatesFilter<"PurchaseOrder"> | number
    status?: EnumPurchaseOrderStatusWithAggregatesFilter<"PurchaseOrder"> | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeWithAggregatesFilter<"PurchaseOrder"> | Date | string
    receiveDate?: DateTimeNullableWithAggregatesFilter<"PurchaseOrder"> | Date | string | null
    notes?: StringNullableWithAggregatesFilter<"PurchaseOrder"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PurchaseOrder"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PurchaseOrder"> | Date | string
  }

  export type PurchaseOrderLineWhereInput = {
    AND?: PurchaseOrderLineWhereInput | PurchaseOrderLineWhereInput[]
    OR?: PurchaseOrderLineWhereInput[]
    NOT?: PurchaseOrderLineWhereInput | PurchaseOrderLineWhereInput[]
    id?: IntFilter<"PurchaseOrderLine"> | number
    purchaseOrderId?: IntFilter<"PurchaseOrderLine"> | number
    productId?: IntFilter<"PurchaseOrderLine"> | number
    quantity?: IntFilter<"PurchaseOrderLine"> | number
    receivedQty?: IntFilter<"PurchaseOrderLine"> | number
    unitPrice?: FloatFilter<"PurchaseOrderLine"> | number
    purchaseOrder?: XOR<PurchaseOrderRelationFilter, PurchaseOrderWhereInput>
    product?: XOR<ProductRelationFilter, ProductWhereInput>
  }

  export type PurchaseOrderLineOrderByWithRelationInput = {
    id?: SortOrder
    purchaseOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    receivedQty?: SortOrder
    unitPrice?: SortOrder
    purchaseOrder?: PurchaseOrderOrderByWithRelationInput
    product?: ProductOrderByWithRelationInput
  }

  export type PurchaseOrderLineWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PurchaseOrderLineWhereInput | PurchaseOrderLineWhereInput[]
    OR?: PurchaseOrderLineWhereInput[]
    NOT?: PurchaseOrderLineWhereInput | PurchaseOrderLineWhereInput[]
    purchaseOrderId?: IntFilter<"PurchaseOrderLine"> | number
    productId?: IntFilter<"PurchaseOrderLine"> | number
    quantity?: IntFilter<"PurchaseOrderLine"> | number
    receivedQty?: IntFilter<"PurchaseOrderLine"> | number
    unitPrice?: FloatFilter<"PurchaseOrderLine"> | number
    purchaseOrder?: XOR<PurchaseOrderRelationFilter, PurchaseOrderWhereInput>
    product?: XOR<ProductRelationFilter, ProductWhereInput>
  }, "id">

  export type PurchaseOrderLineOrderByWithAggregationInput = {
    id?: SortOrder
    purchaseOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    receivedQty?: SortOrder
    unitPrice?: SortOrder
    _count?: PurchaseOrderLineCountOrderByAggregateInput
    _avg?: PurchaseOrderLineAvgOrderByAggregateInput
    _max?: PurchaseOrderLineMaxOrderByAggregateInput
    _min?: PurchaseOrderLineMinOrderByAggregateInput
    _sum?: PurchaseOrderLineSumOrderByAggregateInput
  }

  export type PurchaseOrderLineScalarWhereWithAggregatesInput = {
    AND?: PurchaseOrderLineScalarWhereWithAggregatesInput | PurchaseOrderLineScalarWhereWithAggregatesInput[]
    OR?: PurchaseOrderLineScalarWhereWithAggregatesInput[]
    NOT?: PurchaseOrderLineScalarWhereWithAggregatesInput | PurchaseOrderLineScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PurchaseOrderLine"> | number
    purchaseOrderId?: IntWithAggregatesFilter<"PurchaseOrderLine"> | number
    productId?: IntWithAggregatesFilter<"PurchaseOrderLine"> | number
    quantity?: IntWithAggregatesFilter<"PurchaseOrderLine"> | number
    receivedQty?: IntWithAggregatesFilter<"PurchaseOrderLine"> | number
    unitPrice?: FloatWithAggregatesFilter<"PurchaseOrderLine"> | number
  }

  export type BillOfMaterialWhereInput = {
    AND?: BillOfMaterialWhereInput | BillOfMaterialWhereInput[]
    OR?: BillOfMaterialWhereInput[]
    NOT?: BillOfMaterialWhereInput | BillOfMaterialWhereInput[]
    id?: IntFilter<"BillOfMaterial"> | number
    name?: StringFilter<"BillOfMaterial"> | string
    productId?: IntFilter<"BillOfMaterial"> | number
    quantity?: IntFilter<"BillOfMaterial"> | number
    createdAt?: DateTimeFilter<"BillOfMaterial"> | Date | string
    updatedAt?: DateTimeFilter<"BillOfMaterial"> | Date | string
    product?: XOR<ProductRelationFilter, ProductWhereInput>
    lines?: BOMLineListRelationFilter
    manufacturingOrders?: ManufacturingOrderListRelationFilter
  }

  export type BillOfMaterialOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    product?: ProductOrderByWithRelationInput
    lines?: BOMLineOrderByRelationAggregateInput
    manufacturingOrders?: ManufacturingOrderOrderByRelationAggregateInput
  }

  export type BillOfMaterialWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: BillOfMaterialWhereInput | BillOfMaterialWhereInput[]
    OR?: BillOfMaterialWhereInput[]
    NOT?: BillOfMaterialWhereInput | BillOfMaterialWhereInput[]
    name?: StringFilter<"BillOfMaterial"> | string
    productId?: IntFilter<"BillOfMaterial"> | number
    quantity?: IntFilter<"BillOfMaterial"> | number
    createdAt?: DateTimeFilter<"BillOfMaterial"> | Date | string
    updatedAt?: DateTimeFilter<"BillOfMaterial"> | Date | string
    product?: XOR<ProductRelationFilter, ProductWhereInput>
    lines?: BOMLineListRelationFilter
    manufacturingOrders?: ManufacturingOrderListRelationFilter
  }, "id">

  export type BillOfMaterialOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: BillOfMaterialCountOrderByAggregateInput
    _avg?: BillOfMaterialAvgOrderByAggregateInput
    _max?: BillOfMaterialMaxOrderByAggregateInput
    _min?: BillOfMaterialMinOrderByAggregateInput
    _sum?: BillOfMaterialSumOrderByAggregateInput
  }

  export type BillOfMaterialScalarWhereWithAggregatesInput = {
    AND?: BillOfMaterialScalarWhereWithAggregatesInput | BillOfMaterialScalarWhereWithAggregatesInput[]
    OR?: BillOfMaterialScalarWhereWithAggregatesInput[]
    NOT?: BillOfMaterialScalarWhereWithAggregatesInput | BillOfMaterialScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"BillOfMaterial"> | number
    name?: StringWithAggregatesFilter<"BillOfMaterial"> | string
    productId?: IntWithAggregatesFilter<"BillOfMaterial"> | number
    quantity?: IntWithAggregatesFilter<"BillOfMaterial"> | number
    createdAt?: DateTimeWithAggregatesFilter<"BillOfMaterial"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"BillOfMaterial"> | Date | string
  }

  export type BOMLineWhereInput = {
    AND?: BOMLineWhereInput | BOMLineWhereInput[]
    OR?: BOMLineWhereInput[]
    NOT?: BOMLineWhereInput | BOMLineWhereInput[]
    id?: IntFilter<"BOMLine"> | number
    bomId?: IntFilter<"BOMLine"> | number
    productId?: IntFilter<"BOMLine"> | number
    quantity?: IntFilter<"BOMLine"> | number
    bom?: XOR<BillOfMaterialRelationFilter, BillOfMaterialWhereInput>
    product?: XOR<ProductRelationFilter, ProductWhereInput>
  }

  export type BOMLineOrderByWithRelationInput = {
    id?: SortOrder
    bomId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    bom?: BillOfMaterialOrderByWithRelationInput
    product?: ProductOrderByWithRelationInput
  }

  export type BOMLineWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: BOMLineWhereInput | BOMLineWhereInput[]
    OR?: BOMLineWhereInput[]
    NOT?: BOMLineWhereInput | BOMLineWhereInput[]
    bomId?: IntFilter<"BOMLine"> | number
    productId?: IntFilter<"BOMLine"> | number
    quantity?: IntFilter<"BOMLine"> | number
    bom?: XOR<BillOfMaterialRelationFilter, BillOfMaterialWhereInput>
    product?: XOR<ProductRelationFilter, ProductWhereInput>
  }, "id">

  export type BOMLineOrderByWithAggregationInput = {
    id?: SortOrder
    bomId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    _count?: BOMLineCountOrderByAggregateInput
    _avg?: BOMLineAvgOrderByAggregateInput
    _max?: BOMLineMaxOrderByAggregateInput
    _min?: BOMLineMinOrderByAggregateInput
    _sum?: BOMLineSumOrderByAggregateInput
  }

  export type BOMLineScalarWhereWithAggregatesInput = {
    AND?: BOMLineScalarWhereWithAggregatesInput | BOMLineScalarWhereWithAggregatesInput[]
    OR?: BOMLineScalarWhereWithAggregatesInput[]
    NOT?: BOMLineScalarWhereWithAggregatesInput | BOMLineScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"BOMLine"> | number
    bomId?: IntWithAggregatesFilter<"BOMLine"> | number
    productId?: IntWithAggregatesFilter<"BOMLine"> | number
    quantity?: IntWithAggregatesFilter<"BOMLine"> | number
  }

  export type ManufacturingOrderWhereInput = {
    AND?: ManufacturingOrderWhereInput | ManufacturingOrderWhereInput[]
    OR?: ManufacturingOrderWhereInput[]
    NOT?: ManufacturingOrderWhereInput | ManufacturingOrderWhereInput[]
    id?: IntFilter<"ManufacturingOrder"> | number
    reference?: StringFilter<"ManufacturingOrder"> | string
    productId?: IntFilter<"ManufacturingOrder"> | number
    bomId?: IntNullableFilter<"ManufacturingOrder"> | number | null
    assignedUserId?: IntFilter<"ManufacturingOrder"> | number
    status?: EnumManufacturingOrderStatusFilter<"ManufacturingOrder"> | $Enums.ManufacturingOrderStatus
    quantity?: IntFilter<"ManufacturingOrder"> | number
    scheduledDate?: DateTimeNullableFilter<"ManufacturingOrder"> | Date | string | null
    notes?: StringNullableFilter<"ManufacturingOrder"> | string | null
    createdAt?: DateTimeFilter<"ManufacturingOrder"> | Date | string
    updatedAt?: DateTimeFilter<"ManufacturingOrder"> | Date | string
    product?: XOR<ProductRelationFilter, ProductWhereInput>
    bom?: XOR<BillOfMaterialNullableRelationFilter, BillOfMaterialWhereInput> | null
    assignedUser?: XOR<UserRelationFilter, UserWhereInput>
  }

  export type ManufacturingOrderOrderByWithRelationInput = {
    id?: SortOrder
    reference?: SortOrder
    productId?: SortOrder
    bomId?: SortOrderInput | SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    quantity?: SortOrder
    scheduledDate?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    product?: ProductOrderByWithRelationInput
    bom?: BillOfMaterialOrderByWithRelationInput
    assignedUser?: UserOrderByWithRelationInput
  }

  export type ManufacturingOrderWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    reference?: string
    AND?: ManufacturingOrderWhereInput | ManufacturingOrderWhereInput[]
    OR?: ManufacturingOrderWhereInput[]
    NOT?: ManufacturingOrderWhereInput | ManufacturingOrderWhereInput[]
    productId?: IntFilter<"ManufacturingOrder"> | number
    bomId?: IntNullableFilter<"ManufacturingOrder"> | number | null
    assignedUserId?: IntFilter<"ManufacturingOrder"> | number
    status?: EnumManufacturingOrderStatusFilter<"ManufacturingOrder"> | $Enums.ManufacturingOrderStatus
    quantity?: IntFilter<"ManufacturingOrder"> | number
    scheduledDate?: DateTimeNullableFilter<"ManufacturingOrder"> | Date | string | null
    notes?: StringNullableFilter<"ManufacturingOrder"> | string | null
    createdAt?: DateTimeFilter<"ManufacturingOrder"> | Date | string
    updatedAt?: DateTimeFilter<"ManufacturingOrder"> | Date | string
    product?: XOR<ProductRelationFilter, ProductWhereInput>
    bom?: XOR<BillOfMaterialNullableRelationFilter, BillOfMaterialWhereInput> | null
    assignedUser?: XOR<UserRelationFilter, UserWhereInput>
  }, "id" | "reference">

  export type ManufacturingOrderOrderByWithAggregationInput = {
    id?: SortOrder
    reference?: SortOrder
    productId?: SortOrder
    bomId?: SortOrderInput | SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    quantity?: SortOrder
    scheduledDate?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ManufacturingOrderCountOrderByAggregateInput
    _avg?: ManufacturingOrderAvgOrderByAggregateInput
    _max?: ManufacturingOrderMaxOrderByAggregateInput
    _min?: ManufacturingOrderMinOrderByAggregateInput
    _sum?: ManufacturingOrderSumOrderByAggregateInput
  }

  export type ManufacturingOrderScalarWhereWithAggregatesInput = {
    AND?: ManufacturingOrderScalarWhereWithAggregatesInput | ManufacturingOrderScalarWhereWithAggregatesInput[]
    OR?: ManufacturingOrderScalarWhereWithAggregatesInput[]
    NOT?: ManufacturingOrderScalarWhereWithAggregatesInput | ManufacturingOrderScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ManufacturingOrder"> | number
    reference?: StringWithAggregatesFilter<"ManufacturingOrder"> | string
    productId?: IntWithAggregatesFilter<"ManufacturingOrder"> | number
    bomId?: IntNullableWithAggregatesFilter<"ManufacturingOrder"> | number | null
    assignedUserId?: IntWithAggregatesFilter<"ManufacturingOrder"> | number
    status?: EnumManufacturingOrderStatusWithAggregatesFilter<"ManufacturingOrder"> | $Enums.ManufacturingOrderStatus
    quantity?: IntWithAggregatesFilter<"ManufacturingOrder"> | number
    scheduledDate?: DateTimeNullableWithAggregatesFilter<"ManufacturingOrder"> | Date | string | null
    notes?: StringNullableWithAggregatesFilter<"ManufacturingOrder"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ManufacturingOrder"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ManufacturingOrder"> | Date | string
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    id?: IntFilter<"AuditLog"> | number
    userId?: IntFilter<"AuditLog"> | number
    action?: StringFilter<"AuditLog"> | string
    module?: StringFilter<"AuditLog"> | string
    reference?: StringNullableFilter<"AuditLog"> | string | null
    details?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    user?: XOR<UserRelationFilter, UserWhereInput>
  }

  export type AuditLogOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    module?: SortOrder
    reference?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    userId?: IntFilter<"AuditLog"> | number
    action?: StringFilter<"AuditLog"> | string
    module?: StringFilter<"AuditLog"> | string
    reference?: StringNullableFilter<"AuditLog"> | string | null
    details?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    user?: XOR<UserRelationFilter, UserWhereInput>
  }, "id">

  export type AuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    module?: SortOrder
    reference?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _avg?: AuditLogAvgOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
    _sum?: AuditLogSumOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AuditLog"> | number
    userId?: IntWithAggregatesFilter<"AuditLog"> | number
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    module?: StringWithAggregatesFilter<"AuditLog"> | string
    reference?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    details?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type UserCreateInput = {
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedSaleOrders?: SaleOrderCreateNestedManyWithoutAssignedUserInput
    assignedPurchaseOrders?: PurchaseOrderCreateNestedManyWithoutAssignedUserInput
    assignedManufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutAssignedUserInput
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedSaleOrders?: SaleOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    assignedPurchaseOrders?: PurchaseOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    assignedManufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedSaleOrders?: SaleOrderUpdateManyWithoutAssignedUserNestedInput
    assignedPurchaseOrders?: PurchaseOrderUpdateManyWithoutAssignedUserNestedInput
    assignedManufacturingOrders?: ManufacturingOrderUpdateManyWithoutAssignedUserNestedInput
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedSaleOrders?: SaleOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    assignedPurchaseOrders?: PurchaseOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    assignedManufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductCreateInput = {
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineCreateNestedManyWithoutProductInput
    purchaseOrderLines?: PurchaseOrderLineCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialCreateNestedManyWithoutProductInput
    bomLines?: BOMLineCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateInput = {
    id?: number
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineUncheckedCreateNestedManyWithoutProductInput
    purchaseOrderLines?: PurchaseOrderLineUncheckedCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialUncheckedCreateNestedManyWithoutProductInput
    bomLines?: BOMLineUncheckedCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductUpdateInput = {
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUpdateManyWithoutProductNestedInput
    purchaseOrderLines?: PurchaseOrderLineUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUncheckedUpdateManyWithoutProductNestedInput
    purchaseOrderLines?: PurchaseOrderLineUncheckedUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUncheckedUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUncheckedUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyInput = {
    id?: number
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUpdateManyMutationInput = {
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContactCreateInput = {
    name: string
    email?: string | null
    phone?: string | null
    type?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrders?: SaleOrderCreateNestedManyWithoutContactInput
    purchaseOrders?: PurchaseOrderCreateNestedManyWithoutContactInput
  }

  export type ContactUncheckedCreateInput = {
    id?: number
    name: string
    email?: string | null
    phone?: string | null
    type?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrders?: SaleOrderUncheckedCreateNestedManyWithoutContactInput
    purchaseOrders?: PurchaseOrderUncheckedCreateNestedManyWithoutContactInput
  }

  export type ContactUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrders?: SaleOrderUpdateManyWithoutContactNestedInput
    purchaseOrders?: PurchaseOrderUpdateManyWithoutContactNestedInput
  }

  export type ContactUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrders?: SaleOrderUncheckedUpdateManyWithoutContactNestedInput
    purchaseOrders?: PurchaseOrderUncheckedUpdateManyWithoutContactNestedInput
  }

  export type ContactCreateManyInput = {
    id?: number
    name: string
    email?: string | null
    phone?: string | null
    type?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContactUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContactUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SaleOrderCreateInput = {
    reference: string
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    contact: ContactCreateNestedOneWithoutSaleOrdersInput
    assignedUser: UserCreateNestedOneWithoutAssignedSaleOrdersInput
    lines?: SaleOrderLineCreateNestedManyWithoutSaleOrderInput
  }

  export type SaleOrderUncheckedCreateInput = {
    id?: number
    reference: string
    contactId: number
    assignedUserId: number
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: SaleOrderLineUncheckedCreateNestedManyWithoutSaleOrderInput
  }

  export type SaleOrderUpdateInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contact?: ContactUpdateOneRequiredWithoutSaleOrdersNestedInput
    assignedUser?: UserUpdateOneRequiredWithoutAssignedSaleOrdersNestedInput
    lines?: SaleOrderLineUpdateManyWithoutSaleOrderNestedInput
  }

  export type SaleOrderUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: SaleOrderLineUncheckedUpdateManyWithoutSaleOrderNestedInput
  }

  export type SaleOrderCreateManyInput = {
    id?: number
    reference: string
    contactId: number
    assignedUserId: number
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SaleOrderUpdateManyMutationInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SaleOrderUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SaleOrderLineCreateInput = {
    quantity?: number
    deliveredQty?: number
    unitPrice?: number
    saleOrder: SaleOrderCreateNestedOneWithoutLinesInput
    product: ProductCreateNestedOneWithoutSaleOrderLinesInput
  }

  export type SaleOrderLineUncheckedCreateInput = {
    id?: number
    saleOrderId: number
    productId: number
    quantity?: number
    deliveredQty?: number
    unitPrice?: number
  }

  export type SaleOrderLineUpdateInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
    saleOrder?: SaleOrderUpdateOneRequiredWithoutLinesNestedInput
    product?: ProductUpdateOneRequiredWithoutSaleOrderLinesNestedInput
  }

  export type SaleOrderLineUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    saleOrderId?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type SaleOrderLineCreateManyInput = {
    id?: number
    saleOrderId: number
    productId: number
    quantity?: number
    deliveredQty?: number
    unitPrice?: number
  }

  export type SaleOrderLineUpdateManyMutationInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type SaleOrderLineUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    saleOrderId?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type PurchaseOrderCreateInput = {
    reference: string
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    contact: ContactCreateNestedOneWithoutPurchaseOrdersInput
    assignedUser: UserCreateNestedOneWithoutAssignedPurchaseOrdersInput
    lines?: PurchaseOrderLineCreateNestedManyWithoutPurchaseOrderInput
  }

  export type PurchaseOrderUncheckedCreateInput = {
    id?: number
    reference: string
    contactId: number
    assignedUserId: number
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: PurchaseOrderLineUncheckedCreateNestedManyWithoutPurchaseOrderInput
  }

  export type PurchaseOrderUpdateInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contact?: ContactUpdateOneRequiredWithoutPurchaseOrdersNestedInput
    assignedUser?: UserUpdateOneRequiredWithoutAssignedPurchaseOrdersNestedInput
    lines?: PurchaseOrderLineUpdateManyWithoutPurchaseOrderNestedInput
  }

  export type PurchaseOrderUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: PurchaseOrderLineUncheckedUpdateManyWithoutPurchaseOrderNestedInput
  }

  export type PurchaseOrderCreateManyInput = {
    id?: number
    reference: string
    contactId: number
    assignedUserId: number
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PurchaseOrderUpdateManyMutationInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PurchaseOrderUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PurchaseOrderLineCreateInput = {
    quantity?: number
    receivedQty?: number
    unitPrice?: number
    purchaseOrder: PurchaseOrderCreateNestedOneWithoutLinesInput
    product: ProductCreateNestedOneWithoutPurchaseOrderLinesInput
  }

  export type PurchaseOrderLineUncheckedCreateInput = {
    id?: number
    purchaseOrderId: number
    productId: number
    quantity?: number
    receivedQty?: number
    unitPrice?: number
  }

  export type PurchaseOrderLineUpdateInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
    purchaseOrder?: PurchaseOrderUpdateOneRequiredWithoutLinesNestedInput
    product?: ProductUpdateOneRequiredWithoutPurchaseOrderLinesNestedInput
  }

  export type PurchaseOrderLineUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    purchaseOrderId?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type PurchaseOrderLineCreateManyInput = {
    id?: number
    purchaseOrderId: number
    productId: number
    quantity?: number
    receivedQty?: number
    unitPrice?: number
  }

  export type PurchaseOrderLineUpdateManyMutationInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type PurchaseOrderLineUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    purchaseOrderId?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type BillOfMaterialCreateInput = {
    name: string
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutBomsInput
    lines?: BOMLineCreateNestedManyWithoutBomInput
    manufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutBomInput
  }

  export type BillOfMaterialUncheckedCreateInput = {
    id?: number
    name: string
    productId: number
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: BOMLineUncheckedCreateNestedManyWithoutBomInput
    manufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutBomInput
  }

  export type BillOfMaterialUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutBomsNestedInput
    lines?: BOMLineUpdateManyWithoutBomNestedInput
    manufacturingOrders?: ManufacturingOrderUpdateManyWithoutBomNestedInput
  }

  export type BillOfMaterialUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: BOMLineUncheckedUpdateManyWithoutBomNestedInput
    manufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutBomNestedInput
  }

  export type BillOfMaterialCreateManyInput = {
    id?: number
    name: string
    productId: number
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BillOfMaterialUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillOfMaterialUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BOMLineCreateInput = {
    quantity?: number
    bom: BillOfMaterialCreateNestedOneWithoutLinesInput
    product: ProductCreateNestedOneWithoutBomLinesInput
  }

  export type BOMLineUncheckedCreateInput = {
    id?: number
    bomId: number
    productId: number
    quantity?: number
  }

  export type BOMLineUpdateInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    bom?: BillOfMaterialUpdateOneRequiredWithoutLinesNestedInput
    product?: ProductUpdateOneRequiredWithoutBomLinesNestedInput
  }

  export type BOMLineUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    bomId?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
  }

  export type BOMLineCreateManyInput = {
    id?: number
    bomId: number
    productId: number
    quantity?: number
  }

  export type BOMLineUpdateManyMutationInput = {
    quantity?: IntFieldUpdateOperationsInput | number
  }

  export type BOMLineUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    bomId?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
  }

  export type ManufacturingOrderCreateInput = {
    reference: string
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutManufacturingOrdersInput
    bom?: BillOfMaterialCreateNestedOneWithoutManufacturingOrdersInput
    assignedUser: UserCreateNestedOneWithoutAssignedManufacturingOrdersInput
  }

  export type ManufacturingOrderUncheckedCreateInput = {
    id?: number
    reference: string
    productId: number
    bomId?: number | null
    assignedUserId: number
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ManufacturingOrderUpdateInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutManufacturingOrdersNestedInput
    bom?: BillOfMaterialUpdateOneWithoutManufacturingOrdersNestedInput
    assignedUser?: UserUpdateOneRequiredWithoutAssignedManufacturingOrdersNestedInput
  }

  export type ManufacturingOrderUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    bomId?: NullableIntFieldUpdateOperationsInput | number | null
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ManufacturingOrderCreateManyInput = {
    id?: number
    reference: string
    productId: number
    bomId?: number | null
    assignedUserId: number
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ManufacturingOrderUpdateManyMutationInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ManufacturingOrderUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    bomId?: NullableIntFieldUpdateOperationsInput | number | null
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateInput = {
    action: string
    module: string
    reference?: string | null
    details?: string | null
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutAuditLogsInput
  }

  export type AuditLogUncheckedCreateInput = {
    id?: number
    userId: number
    action: string
    module: string
    reference?: string | null
    details?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    action?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditLogsNestedInput
  }

  export type AuditLogUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    id?: number
    userId: number
    action: string
    module: string
    reference?: string | null
    details?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    action?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type SaleOrderListRelationFilter = {
    every?: SaleOrderWhereInput
    some?: SaleOrderWhereInput
    none?: SaleOrderWhereInput
  }

  export type PurchaseOrderListRelationFilter = {
    every?: PurchaseOrderWhereInput
    some?: PurchaseOrderWhereInput
    none?: PurchaseOrderWhereInput
  }

  export type ManufacturingOrderListRelationFilter = {
    every?: ManufacturingOrderWhereInput
    some?: ManufacturingOrderWhereInput
    none?: ManufacturingOrderWhereInput
  }

  export type AuditLogListRelationFilter = {
    every?: AuditLogWhereInput
    some?: AuditLogWhereInput
    none?: AuditLogWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SaleOrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PurchaseOrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ManufacturingOrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AuditLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    loginId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    otpCode?: SortOrder
    otpExpires?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    loginId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    otpCode?: SortOrder
    otpExpires?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    loginId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    otpCode?: SortOrder
    otpExpires?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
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

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type EnumProcurementTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ProcurementType | EnumProcurementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ProcurementType[] | ListEnumProcurementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProcurementType[] | ListEnumProcurementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumProcurementTypeFilter<$PrismaModel> | $Enums.ProcurementType
  }

  export type SaleOrderLineListRelationFilter = {
    every?: SaleOrderLineWhereInput
    some?: SaleOrderLineWhereInput
    none?: SaleOrderLineWhereInput
  }

  export type PurchaseOrderLineListRelationFilter = {
    every?: PurchaseOrderLineWhereInput
    some?: PurchaseOrderLineWhereInput
    none?: PurchaseOrderLineWhereInput
  }

  export type BillOfMaterialListRelationFilter = {
    every?: BillOfMaterialWhereInput
    some?: BillOfMaterialWhereInput
    none?: BillOfMaterialWhereInput
  }

  export type BOMLineListRelationFilter = {
    every?: BOMLineWhereInput
    some?: BOMLineWhereInput
    none?: BOMLineWhereInput
  }

  export type SaleOrderLineOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PurchaseOrderLineOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BillOfMaterialOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BOMLineOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrder
    price?: SortOrder
    procurementType?: SortOrder
    onHandQty?: SortOrder
    reservedQty?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
    onHandQty?: SortOrder
    reservedQty?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrder
    price?: SortOrder
    procurementType?: SortOrder
    onHandQty?: SortOrder
    reservedQty?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    sku?: SortOrder
    name?: SortOrder
    description?: SortOrder
    price?: SortOrder
    procurementType?: SortOrder
    onHandQty?: SortOrder
    reservedQty?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
    onHandQty?: SortOrder
    reservedQty?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type EnumProcurementTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProcurementType | EnumProcurementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ProcurementType[] | ListEnumProcurementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProcurementType[] | ListEnumProcurementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumProcurementTypeWithAggregatesFilter<$PrismaModel> | $Enums.ProcurementType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProcurementTypeFilter<$PrismaModel>
    _max?: NestedEnumProcurementTypeFilter<$PrismaModel>
  }

  export type ContactCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContactAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ContactMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContactMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContactSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type EnumSaleOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SaleOrderStatus | EnumSaleOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SaleOrderStatus[] | ListEnumSaleOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SaleOrderStatus[] | ListEnumSaleOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSaleOrderStatusFilter<$PrismaModel> | $Enums.SaleOrderStatus
  }

  export type ContactRelationFilter = {
    is?: ContactWhereInput
    isNot?: ContactWhereInput
  }

  export type UserRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SaleOrderCountOrderByAggregateInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    deliveryDate?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SaleOrderAvgOrderByAggregateInput = {
    id?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
  }

  export type SaleOrderMaxOrderByAggregateInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    deliveryDate?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SaleOrderMinOrderByAggregateInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    deliveryDate?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SaleOrderSumOrderByAggregateInput = {
    id?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
  }

  export type EnumSaleOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SaleOrderStatus | EnumSaleOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SaleOrderStatus[] | ListEnumSaleOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SaleOrderStatus[] | ListEnumSaleOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSaleOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.SaleOrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSaleOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumSaleOrderStatusFilter<$PrismaModel>
  }

  export type SaleOrderRelationFilter = {
    is?: SaleOrderWhereInput
    isNot?: SaleOrderWhereInput
  }

  export type ProductRelationFilter = {
    is?: ProductWhereInput
    isNot?: ProductWhereInput
  }

  export type SaleOrderLineCountOrderByAggregateInput = {
    id?: SortOrder
    saleOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    deliveredQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type SaleOrderLineAvgOrderByAggregateInput = {
    id?: SortOrder
    saleOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    deliveredQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type SaleOrderLineMaxOrderByAggregateInput = {
    id?: SortOrder
    saleOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    deliveredQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type SaleOrderLineMinOrderByAggregateInput = {
    id?: SortOrder
    saleOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    deliveredQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type SaleOrderLineSumOrderByAggregateInput = {
    id?: SortOrder
    saleOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    deliveredQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type EnumPurchaseOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PurchaseOrderStatus | EnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PurchaseOrderStatus[] | ListEnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PurchaseOrderStatus[] | ListEnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPurchaseOrderStatusFilter<$PrismaModel> | $Enums.PurchaseOrderStatus
  }

  export type PurchaseOrderCountOrderByAggregateInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    receiveDate?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PurchaseOrderAvgOrderByAggregateInput = {
    id?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
  }

  export type PurchaseOrderMaxOrderByAggregateInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    receiveDate?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PurchaseOrderMinOrderByAggregateInput = {
    id?: SortOrder
    reference?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    orderDate?: SortOrder
    receiveDate?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PurchaseOrderSumOrderByAggregateInput = {
    id?: SortOrder
    contactId?: SortOrder
    assignedUserId?: SortOrder
  }

  export type EnumPurchaseOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PurchaseOrderStatus | EnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PurchaseOrderStatus[] | ListEnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PurchaseOrderStatus[] | ListEnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPurchaseOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.PurchaseOrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPurchaseOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumPurchaseOrderStatusFilter<$PrismaModel>
  }

  export type PurchaseOrderRelationFilter = {
    is?: PurchaseOrderWhereInput
    isNot?: PurchaseOrderWhereInput
  }

  export type PurchaseOrderLineCountOrderByAggregateInput = {
    id?: SortOrder
    purchaseOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    receivedQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type PurchaseOrderLineAvgOrderByAggregateInput = {
    id?: SortOrder
    purchaseOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    receivedQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type PurchaseOrderLineMaxOrderByAggregateInput = {
    id?: SortOrder
    purchaseOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    receivedQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type PurchaseOrderLineMinOrderByAggregateInput = {
    id?: SortOrder
    purchaseOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    receivedQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type PurchaseOrderLineSumOrderByAggregateInput = {
    id?: SortOrder
    purchaseOrderId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    receivedQty?: SortOrder
    unitPrice?: SortOrder
  }

  export type BillOfMaterialCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BillOfMaterialAvgOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
  }

  export type BillOfMaterialMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BillOfMaterialMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BillOfMaterialSumOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
  }

  export type BillOfMaterialRelationFilter = {
    is?: BillOfMaterialWhereInput
    isNot?: BillOfMaterialWhereInput
  }

  export type BOMLineCountOrderByAggregateInput = {
    id?: SortOrder
    bomId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
  }

  export type BOMLineAvgOrderByAggregateInput = {
    id?: SortOrder
    bomId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
  }

  export type BOMLineMaxOrderByAggregateInput = {
    id?: SortOrder
    bomId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
  }

  export type BOMLineMinOrderByAggregateInput = {
    id?: SortOrder
    bomId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
  }

  export type BOMLineSumOrderByAggregateInput = {
    id?: SortOrder
    bomId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type EnumManufacturingOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ManufacturingOrderStatus | EnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ManufacturingOrderStatus[] | ListEnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ManufacturingOrderStatus[] | ListEnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumManufacturingOrderStatusFilter<$PrismaModel> | $Enums.ManufacturingOrderStatus
  }

  export type BillOfMaterialNullableRelationFilter = {
    is?: BillOfMaterialWhereInput | null
    isNot?: BillOfMaterialWhereInput | null
  }

  export type ManufacturingOrderCountOrderByAggregateInput = {
    id?: SortOrder
    reference?: SortOrder
    productId?: SortOrder
    bomId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    quantity?: SortOrder
    scheduledDate?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ManufacturingOrderAvgOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    bomId?: SortOrder
    assignedUserId?: SortOrder
    quantity?: SortOrder
  }

  export type ManufacturingOrderMaxOrderByAggregateInput = {
    id?: SortOrder
    reference?: SortOrder
    productId?: SortOrder
    bomId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    quantity?: SortOrder
    scheduledDate?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ManufacturingOrderMinOrderByAggregateInput = {
    id?: SortOrder
    reference?: SortOrder
    productId?: SortOrder
    bomId?: SortOrder
    assignedUserId?: SortOrder
    status?: SortOrder
    quantity?: SortOrder
    scheduledDate?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ManufacturingOrderSumOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    bomId?: SortOrder
    assignedUserId?: SortOrder
    quantity?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumManufacturingOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ManufacturingOrderStatus | EnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ManufacturingOrderStatus[] | ListEnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ManufacturingOrderStatus[] | ListEnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumManufacturingOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.ManufacturingOrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumManufacturingOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumManufacturingOrderStatusFilter<$PrismaModel>
  }

  export type AuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    module?: SortOrder
    reference?: SortOrder
    details?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    module?: SortOrder
    reference?: SortOrder
    details?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    module?: SortOrder
    reference?: SortOrder
    details?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type SaleOrderCreateNestedManyWithoutAssignedUserInput = {
    create?: XOR<SaleOrderCreateWithoutAssignedUserInput, SaleOrderUncheckedCreateWithoutAssignedUserInput> | SaleOrderCreateWithoutAssignedUserInput[] | SaleOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: SaleOrderCreateOrConnectWithoutAssignedUserInput | SaleOrderCreateOrConnectWithoutAssignedUserInput[]
    createMany?: SaleOrderCreateManyAssignedUserInputEnvelope
    connect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
  }

  export type PurchaseOrderCreateNestedManyWithoutAssignedUserInput = {
    create?: XOR<PurchaseOrderCreateWithoutAssignedUserInput, PurchaseOrderUncheckedCreateWithoutAssignedUserInput> | PurchaseOrderCreateWithoutAssignedUserInput[] | PurchaseOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutAssignedUserInput | PurchaseOrderCreateOrConnectWithoutAssignedUserInput[]
    createMany?: PurchaseOrderCreateManyAssignedUserInputEnvelope
    connect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
  }

  export type ManufacturingOrderCreateNestedManyWithoutAssignedUserInput = {
    create?: XOR<ManufacturingOrderCreateWithoutAssignedUserInput, ManufacturingOrderUncheckedCreateWithoutAssignedUserInput> | ManufacturingOrderCreateWithoutAssignedUserInput[] | ManufacturingOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutAssignedUserInput | ManufacturingOrderCreateOrConnectWithoutAssignedUserInput[]
    createMany?: ManufacturingOrderCreateManyAssignedUserInputEnvelope
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
  }

  export type AuditLogCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type SaleOrderUncheckedCreateNestedManyWithoutAssignedUserInput = {
    create?: XOR<SaleOrderCreateWithoutAssignedUserInput, SaleOrderUncheckedCreateWithoutAssignedUserInput> | SaleOrderCreateWithoutAssignedUserInput[] | SaleOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: SaleOrderCreateOrConnectWithoutAssignedUserInput | SaleOrderCreateOrConnectWithoutAssignedUserInput[]
    createMany?: SaleOrderCreateManyAssignedUserInputEnvelope
    connect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
  }

  export type PurchaseOrderUncheckedCreateNestedManyWithoutAssignedUserInput = {
    create?: XOR<PurchaseOrderCreateWithoutAssignedUserInput, PurchaseOrderUncheckedCreateWithoutAssignedUserInput> | PurchaseOrderCreateWithoutAssignedUserInput[] | PurchaseOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutAssignedUserInput | PurchaseOrderCreateOrConnectWithoutAssignedUserInput[]
    createMany?: PurchaseOrderCreateManyAssignedUserInputEnvelope
    connect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
  }

  export type ManufacturingOrderUncheckedCreateNestedManyWithoutAssignedUserInput = {
    create?: XOR<ManufacturingOrderCreateWithoutAssignedUserInput, ManufacturingOrderUncheckedCreateWithoutAssignedUserInput> | ManufacturingOrderCreateWithoutAssignedUserInput[] | ManufacturingOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutAssignedUserInput | ManufacturingOrderCreateOrConnectWithoutAssignedUserInput[]
    createMany?: ManufacturingOrderCreateManyAssignedUserInputEnvelope
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
  }

  export type AuditLogUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SaleOrderUpdateManyWithoutAssignedUserNestedInput = {
    create?: XOR<SaleOrderCreateWithoutAssignedUserInput, SaleOrderUncheckedCreateWithoutAssignedUserInput> | SaleOrderCreateWithoutAssignedUserInput[] | SaleOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: SaleOrderCreateOrConnectWithoutAssignedUserInput | SaleOrderCreateOrConnectWithoutAssignedUserInput[]
    upsert?: SaleOrderUpsertWithWhereUniqueWithoutAssignedUserInput | SaleOrderUpsertWithWhereUniqueWithoutAssignedUserInput[]
    createMany?: SaleOrderCreateManyAssignedUserInputEnvelope
    set?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    disconnect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    delete?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    connect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    update?: SaleOrderUpdateWithWhereUniqueWithoutAssignedUserInput | SaleOrderUpdateWithWhereUniqueWithoutAssignedUserInput[]
    updateMany?: SaleOrderUpdateManyWithWhereWithoutAssignedUserInput | SaleOrderUpdateManyWithWhereWithoutAssignedUserInput[]
    deleteMany?: SaleOrderScalarWhereInput | SaleOrderScalarWhereInput[]
  }

  export type PurchaseOrderUpdateManyWithoutAssignedUserNestedInput = {
    create?: XOR<PurchaseOrderCreateWithoutAssignedUserInput, PurchaseOrderUncheckedCreateWithoutAssignedUserInput> | PurchaseOrderCreateWithoutAssignedUserInput[] | PurchaseOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutAssignedUserInput | PurchaseOrderCreateOrConnectWithoutAssignedUserInput[]
    upsert?: PurchaseOrderUpsertWithWhereUniqueWithoutAssignedUserInput | PurchaseOrderUpsertWithWhereUniqueWithoutAssignedUserInput[]
    createMany?: PurchaseOrderCreateManyAssignedUserInputEnvelope
    set?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    disconnect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    delete?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    connect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    update?: PurchaseOrderUpdateWithWhereUniqueWithoutAssignedUserInput | PurchaseOrderUpdateWithWhereUniqueWithoutAssignedUserInput[]
    updateMany?: PurchaseOrderUpdateManyWithWhereWithoutAssignedUserInput | PurchaseOrderUpdateManyWithWhereWithoutAssignedUserInput[]
    deleteMany?: PurchaseOrderScalarWhereInput | PurchaseOrderScalarWhereInput[]
  }

  export type ManufacturingOrderUpdateManyWithoutAssignedUserNestedInput = {
    create?: XOR<ManufacturingOrderCreateWithoutAssignedUserInput, ManufacturingOrderUncheckedCreateWithoutAssignedUserInput> | ManufacturingOrderCreateWithoutAssignedUserInput[] | ManufacturingOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutAssignedUserInput | ManufacturingOrderCreateOrConnectWithoutAssignedUserInput[]
    upsert?: ManufacturingOrderUpsertWithWhereUniqueWithoutAssignedUserInput | ManufacturingOrderUpsertWithWhereUniqueWithoutAssignedUserInput[]
    createMany?: ManufacturingOrderCreateManyAssignedUserInputEnvelope
    set?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    disconnect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    delete?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    update?: ManufacturingOrderUpdateWithWhereUniqueWithoutAssignedUserInput | ManufacturingOrderUpdateWithWhereUniqueWithoutAssignedUserInput[]
    updateMany?: ManufacturingOrderUpdateManyWithWhereWithoutAssignedUserInput | ManufacturingOrderUpdateManyWithWhereWithoutAssignedUserInput[]
    deleteMany?: ManufacturingOrderScalarWhereInput | ManufacturingOrderScalarWhereInput[]
  }

  export type AuditLogUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutUserInput | AuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutUserInput | AuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutUserInput | AuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type SaleOrderUncheckedUpdateManyWithoutAssignedUserNestedInput = {
    create?: XOR<SaleOrderCreateWithoutAssignedUserInput, SaleOrderUncheckedCreateWithoutAssignedUserInput> | SaleOrderCreateWithoutAssignedUserInput[] | SaleOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: SaleOrderCreateOrConnectWithoutAssignedUserInput | SaleOrderCreateOrConnectWithoutAssignedUserInput[]
    upsert?: SaleOrderUpsertWithWhereUniqueWithoutAssignedUserInput | SaleOrderUpsertWithWhereUniqueWithoutAssignedUserInput[]
    createMany?: SaleOrderCreateManyAssignedUserInputEnvelope
    set?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    disconnect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    delete?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    connect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    update?: SaleOrderUpdateWithWhereUniqueWithoutAssignedUserInput | SaleOrderUpdateWithWhereUniqueWithoutAssignedUserInput[]
    updateMany?: SaleOrderUpdateManyWithWhereWithoutAssignedUserInput | SaleOrderUpdateManyWithWhereWithoutAssignedUserInput[]
    deleteMany?: SaleOrderScalarWhereInput | SaleOrderScalarWhereInput[]
  }

  export type PurchaseOrderUncheckedUpdateManyWithoutAssignedUserNestedInput = {
    create?: XOR<PurchaseOrderCreateWithoutAssignedUserInput, PurchaseOrderUncheckedCreateWithoutAssignedUserInput> | PurchaseOrderCreateWithoutAssignedUserInput[] | PurchaseOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutAssignedUserInput | PurchaseOrderCreateOrConnectWithoutAssignedUserInput[]
    upsert?: PurchaseOrderUpsertWithWhereUniqueWithoutAssignedUserInput | PurchaseOrderUpsertWithWhereUniqueWithoutAssignedUserInput[]
    createMany?: PurchaseOrderCreateManyAssignedUserInputEnvelope
    set?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    disconnect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    delete?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    connect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    update?: PurchaseOrderUpdateWithWhereUniqueWithoutAssignedUserInput | PurchaseOrderUpdateWithWhereUniqueWithoutAssignedUserInput[]
    updateMany?: PurchaseOrderUpdateManyWithWhereWithoutAssignedUserInput | PurchaseOrderUpdateManyWithWhereWithoutAssignedUserInput[]
    deleteMany?: PurchaseOrderScalarWhereInput | PurchaseOrderScalarWhereInput[]
  }

  export type ManufacturingOrderUncheckedUpdateManyWithoutAssignedUserNestedInput = {
    create?: XOR<ManufacturingOrderCreateWithoutAssignedUserInput, ManufacturingOrderUncheckedCreateWithoutAssignedUserInput> | ManufacturingOrderCreateWithoutAssignedUserInput[] | ManufacturingOrderUncheckedCreateWithoutAssignedUserInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutAssignedUserInput | ManufacturingOrderCreateOrConnectWithoutAssignedUserInput[]
    upsert?: ManufacturingOrderUpsertWithWhereUniqueWithoutAssignedUserInput | ManufacturingOrderUpsertWithWhereUniqueWithoutAssignedUserInput[]
    createMany?: ManufacturingOrderCreateManyAssignedUserInputEnvelope
    set?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    disconnect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    delete?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    update?: ManufacturingOrderUpdateWithWhereUniqueWithoutAssignedUserInput | ManufacturingOrderUpdateWithWhereUniqueWithoutAssignedUserInput[]
    updateMany?: ManufacturingOrderUpdateManyWithWhereWithoutAssignedUserInput | ManufacturingOrderUpdateManyWithWhereWithoutAssignedUserInput[]
    deleteMany?: ManufacturingOrderScalarWhereInput | ManufacturingOrderScalarWhereInput[]
  }

  export type AuditLogUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutUserInput | AuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutUserInput | AuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutUserInput | AuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type SaleOrderLineCreateNestedManyWithoutProductInput = {
    create?: XOR<SaleOrderLineCreateWithoutProductInput, SaleOrderLineUncheckedCreateWithoutProductInput> | SaleOrderLineCreateWithoutProductInput[] | SaleOrderLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: SaleOrderLineCreateOrConnectWithoutProductInput | SaleOrderLineCreateOrConnectWithoutProductInput[]
    createMany?: SaleOrderLineCreateManyProductInputEnvelope
    connect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
  }

  export type PurchaseOrderLineCreateNestedManyWithoutProductInput = {
    create?: XOR<PurchaseOrderLineCreateWithoutProductInput, PurchaseOrderLineUncheckedCreateWithoutProductInput> | PurchaseOrderLineCreateWithoutProductInput[] | PurchaseOrderLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PurchaseOrderLineCreateOrConnectWithoutProductInput | PurchaseOrderLineCreateOrConnectWithoutProductInput[]
    createMany?: PurchaseOrderLineCreateManyProductInputEnvelope
    connect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
  }

  export type BillOfMaterialCreateNestedManyWithoutProductInput = {
    create?: XOR<BillOfMaterialCreateWithoutProductInput, BillOfMaterialUncheckedCreateWithoutProductInput> | BillOfMaterialCreateWithoutProductInput[] | BillOfMaterialUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BillOfMaterialCreateOrConnectWithoutProductInput | BillOfMaterialCreateOrConnectWithoutProductInput[]
    createMany?: BillOfMaterialCreateManyProductInputEnvelope
    connect?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
  }

  export type BOMLineCreateNestedManyWithoutProductInput = {
    create?: XOR<BOMLineCreateWithoutProductInput, BOMLineUncheckedCreateWithoutProductInput> | BOMLineCreateWithoutProductInput[] | BOMLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BOMLineCreateOrConnectWithoutProductInput | BOMLineCreateOrConnectWithoutProductInput[]
    createMany?: BOMLineCreateManyProductInputEnvelope
    connect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
  }

  export type ManufacturingOrderCreateNestedManyWithoutProductInput = {
    create?: XOR<ManufacturingOrderCreateWithoutProductInput, ManufacturingOrderUncheckedCreateWithoutProductInput> | ManufacturingOrderCreateWithoutProductInput[] | ManufacturingOrderUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutProductInput | ManufacturingOrderCreateOrConnectWithoutProductInput[]
    createMany?: ManufacturingOrderCreateManyProductInputEnvelope
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
  }

  export type SaleOrderLineUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<SaleOrderLineCreateWithoutProductInput, SaleOrderLineUncheckedCreateWithoutProductInput> | SaleOrderLineCreateWithoutProductInput[] | SaleOrderLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: SaleOrderLineCreateOrConnectWithoutProductInput | SaleOrderLineCreateOrConnectWithoutProductInput[]
    createMany?: SaleOrderLineCreateManyProductInputEnvelope
    connect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
  }

  export type PurchaseOrderLineUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<PurchaseOrderLineCreateWithoutProductInput, PurchaseOrderLineUncheckedCreateWithoutProductInput> | PurchaseOrderLineCreateWithoutProductInput[] | PurchaseOrderLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PurchaseOrderLineCreateOrConnectWithoutProductInput | PurchaseOrderLineCreateOrConnectWithoutProductInput[]
    createMany?: PurchaseOrderLineCreateManyProductInputEnvelope
    connect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
  }

  export type BillOfMaterialUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<BillOfMaterialCreateWithoutProductInput, BillOfMaterialUncheckedCreateWithoutProductInput> | BillOfMaterialCreateWithoutProductInput[] | BillOfMaterialUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BillOfMaterialCreateOrConnectWithoutProductInput | BillOfMaterialCreateOrConnectWithoutProductInput[]
    createMany?: BillOfMaterialCreateManyProductInputEnvelope
    connect?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
  }

  export type BOMLineUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<BOMLineCreateWithoutProductInput, BOMLineUncheckedCreateWithoutProductInput> | BOMLineCreateWithoutProductInput[] | BOMLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BOMLineCreateOrConnectWithoutProductInput | BOMLineCreateOrConnectWithoutProductInput[]
    createMany?: BOMLineCreateManyProductInputEnvelope
    connect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
  }

  export type ManufacturingOrderUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ManufacturingOrderCreateWithoutProductInput, ManufacturingOrderUncheckedCreateWithoutProductInput> | ManufacturingOrderCreateWithoutProductInput[] | ManufacturingOrderUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutProductInput | ManufacturingOrderCreateOrConnectWithoutProductInput[]
    createMany?: ManufacturingOrderCreateManyProductInputEnvelope
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumProcurementTypeFieldUpdateOperationsInput = {
    set?: $Enums.ProcurementType
  }

  export type SaleOrderLineUpdateManyWithoutProductNestedInput = {
    create?: XOR<SaleOrderLineCreateWithoutProductInput, SaleOrderLineUncheckedCreateWithoutProductInput> | SaleOrderLineCreateWithoutProductInput[] | SaleOrderLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: SaleOrderLineCreateOrConnectWithoutProductInput | SaleOrderLineCreateOrConnectWithoutProductInput[]
    upsert?: SaleOrderLineUpsertWithWhereUniqueWithoutProductInput | SaleOrderLineUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: SaleOrderLineCreateManyProductInputEnvelope
    set?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    disconnect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    delete?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    connect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    update?: SaleOrderLineUpdateWithWhereUniqueWithoutProductInput | SaleOrderLineUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: SaleOrderLineUpdateManyWithWhereWithoutProductInput | SaleOrderLineUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: SaleOrderLineScalarWhereInput | SaleOrderLineScalarWhereInput[]
  }

  export type PurchaseOrderLineUpdateManyWithoutProductNestedInput = {
    create?: XOR<PurchaseOrderLineCreateWithoutProductInput, PurchaseOrderLineUncheckedCreateWithoutProductInput> | PurchaseOrderLineCreateWithoutProductInput[] | PurchaseOrderLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PurchaseOrderLineCreateOrConnectWithoutProductInput | PurchaseOrderLineCreateOrConnectWithoutProductInput[]
    upsert?: PurchaseOrderLineUpsertWithWhereUniqueWithoutProductInput | PurchaseOrderLineUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: PurchaseOrderLineCreateManyProductInputEnvelope
    set?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    disconnect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    delete?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    connect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    update?: PurchaseOrderLineUpdateWithWhereUniqueWithoutProductInput | PurchaseOrderLineUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: PurchaseOrderLineUpdateManyWithWhereWithoutProductInput | PurchaseOrderLineUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: PurchaseOrderLineScalarWhereInput | PurchaseOrderLineScalarWhereInput[]
  }

  export type BillOfMaterialUpdateManyWithoutProductNestedInput = {
    create?: XOR<BillOfMaterialCreateWithoutProductInput, BillOfMaterialUncheckedCreateWithoutProductInput> | BillOfMaterialCreateWithoutProductInput[] | BillOfMaterialUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BillOfMaterialCreateOrConnectWithoutProductInput | BillOfMaterialCreateOrConnectWithoutProductInput[]
    upsert?: BillOfMaterialUpsertWithWhereUniqueWithoutProductInput | BillOfMaterialUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: BillOfMaterialCreateManyProductInputEnvelope
    set?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
    disconnect?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
    delete?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
    connect?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
    update?: BillOfMaterialUpdateWithWhereUniqueWithoutProductInput | BillOfMaterialUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: BillOfMaterialUpdateManyWithWhereWithoutProductInput | BillOfMaterialUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: BillOfMaterialScalarWhereInput | BillOfMaterialScalarWhereInput[]
  }

  export type BOMLineUpdateManyWithoutProductNestedInput = {
    create?: XOR<BOMLineCreateWithoutProductInput, BOMLineUncheckedCreateWithoutProductInput> | BOMLineCreateWithoutProductInput[] | BOMLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BOMLineCreateOrConnectWithoutProductInput | BOMLineCreateOrConnectWithoutProductInput[]
    upsert?: BOMLineUpsertWithWhereUniqueWithoutProductInput | BOMLineUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: BOMLineCreateManyProductInputEnvelope
    set?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    disconnect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    delete?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    connect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    update?: BOMLineUpdateWithWhereUniqueWithoutProductInput | BOMLineUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: BOMLineUpdateManyWithWhereWithoutProductInput | BOMLineUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: BOMLineScalarWhereInput | BOMLineScalarWhereInput[]
  }

  export type ManufacturingOrderUpdateManyWithoutProductNestedInput = {
    create?: XOR<ManufacturingOrderCreateWithoutProductInput, ManufacturingOrderUncheckedCreateWithoutProductInput> | ManufacturingOrderCreateWithoutProductInput[] | ManufacturingOrderUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutProductInput | ManufacturingOrderCreateOrConnectWithoutProductInput[]
    upsert?: ManufacturingOrderUpsertWithWhereUniqueWithoutProductInput | ManufacturingOrderUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ManufacturingOrderCreateManyProductInputEnvelope
    set?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    disconnect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    delete?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    update?: ManufacturingOrderUpdateWithWhereUniqueWithoutProductInput | ManufacturingOrderUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ManufacturingOrderUpdateManyWithWhereWithoutProductInput | ManufacturingOrderUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ManufacturingOrderScalarWhereInput | ManufacturingOrderScalarWhereInput[]
  }

  export type SaleOrderLineUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<SaleOrderLineCreateWithoutProductInput, SaleOrderLineUncheckedCreateWithoutProductInput> | SaleOrderLineCreateWithoutProductInput[] | SaleOrderLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: SaleOrderLineCreateOrConnectWithoutProductInput | SaleOrderLineCreateOrConnectWithoutProductInput[]
    upsert?: SaleOrderLineUpsertWithWhereUniqueWithoutProductInput | SaleOrderLineUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: SaleOrderLineCreateManyProductInputEnvelope
    set?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    disconnect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    delete?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    connect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    update?: SaleOrderLineUpdateWithWhereUniqueWithoutProductInput | SaleOrderLineUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: SaleOrderLineUpdateManyWithWhereWithoutProductInput | SaleOrderLineUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: SaleOrderLineScalarWhereInput | SaleOrderLineScalarWhereInput[]
  }

  export type PurchaseOrderLineUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<PurchaseOrderLineCreateWithoutProductInput, PurchaseOrderLineUncheckedCreateWithoutProductInput> | PurchaseOrderLineCreateWithoutProductInput[] | PurchaseOrderLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: PurchaseOrderLineCreateOrConnectWithoutProductInput | PurchaseOrderLineCreateOrConnectWithoutProductInput[]
    upsert?: PurchaseOrderLineUpsertWithWhereUniqueWithoutProductInput | PurchaseOrderLineUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: PurchaseOrderLineCreateManyProductInputEnvelope
    set?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    disconnect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    delete?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    connect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    update?: PurchaseOrderLineUpdateWithWhereUniqueWithoutProductInput | PurchaseOrderLineUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: PurchaseOrderLineUpdateManyWithWhereWithoutProductInput | PurchaseOrderLineUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: PurchaseOrderLineScalarWhereInput | PurchaseOrderLineScalarWhereInput[]
  }

  export type BillOfMaterialUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<BillOfMaterialCreateWithoutProductInput, BillOfMaterialUncheckedCreateWithoutProductInput> | BillOfMaterialCreateWithoutProductInput[] | BillOfMaterialUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BillOfMaterialCreateOrConnectWithoutProductInput | BillOfMaterialCreateOrConnectWithoutProductInput[]
    upsert?: BillOfMaterialUpsertWithWhereUniqueWithoutProductInput | BillOfMaterialUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: BillOfMaterialCreateManyProductInputEnvelope
    set?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
    disconnect?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
    delete?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
    connect?: BillOfMaterialWhereUniqueInput | BillOfMaterialWhereUniqueInput[]
    update?: BillOfMaterialUpdateWithWhereUniqueWithoutProductInput | BillOfMaterialUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: BillOfMaterialUpdateManyWithWhereWithoutProductInput | BillOfMaterialUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: BillOfMaterialScalarWhereInput | BillOfMaterialScalarWhereInput[]
  }

  export type BOMLineUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<BOMLineCreateWithoutProductInput, BOMLineUncheckedCreateWithoutProductInput> | BOMLineCreateWithoutProductInput[] | BOMLineUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BOMLineCreateOrConnectWithoutProductInput | BOMLineCreateOrConnectWithoutProductInput[]
    upsert?: BOMLineUpsertWithWhereUniqueWithoutProductInput | BOMLineUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: BOMLineCreateManyProductInputEnvelope
    set?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    disconnect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    delete?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    connect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    update?: BOMLineUpdateWithWhereUniqueWithoutProductInput | BOMLineUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: BOMLineUpdateManyWithWhereWithoutProductInput | BOMLineUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: BOMLineScalarWhereInput | BOMLineScalarWhereInput[]
  }

  export type ManufacturingOrderUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ManufacturingOrderCreateWithoutProductInput, ManufacturingOrderUncheckedCreateWithoutProductInput> | ManufacturingOrderCreateWithoutProductInput[] | ManufacturingOrderUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutProductInput | ManufacturingOrderCreateOrConnectWithoutProductInput[]
    upsert?: ManufacturingOrderUpsertWithWhereUniqueWithoutProductInput | ManufacturingOrderUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ManufacturingOrderCreateManyProductInputEnvelope
    set?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    disconnect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    delete?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    update?: ManufacturingOrderUpdateWithWhereUniqueWithoutProductInput | ManufacturingOrderUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ManufacturingOrderUpdateManyWithWhereWithoutProductInput | ManufacturingOrderUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ManufacturingOrderScalarWhereInput | ManufacturingOrderScalarWhereInput[]
  }

  export type SaleOrderCreateNestedManyWithoutContactInput = {
    create?: XOR<SaleOrderCreateWithoutContactInput, SaleOrderUncheckedCreateWithoutContactInput> | SaleOrderCreateWithoutContactInput[] | SaleOrderUncheckedCreateWithoutContactInput[]
    connectOrCreate?: SaleOrderCreateOrConnectWithoutContactInput | SaleOrderCreateOrConnectWithoutContactInput[]
    createMany?: SaleOrderCreateManyContactInputEnvelope
    connect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
  }

  export type PurchaseOrderCreateNestedManyWithoutContactInput = {
    create?: XOR<PurchaseOrderCreateWithoutContactInput, PurchaseOrderUncheckedCreateWithoutContactInput> | PurchaseOrderCreateWithoutContactInput[] | PurchaseOrderUncheckedCreateWithoutContactInput[]
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutContactInput | PurchaseOrderCreateOrConnectWithoutContactInput[]
    createMany?: PurchaseOrderCreateManyContactInputEnvelope
    connect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
  }

  export type SaleOrderUncheckedCreateNestedManyWithoutContactInput = {
    create?: XOR<SaleOrderCreateWithoutContactInput, SaleOrderUncheckedCreateWithoutContactInput> | SaleOrderCreateWithoutContactInput[] | SaleOrderUncheckedCreateWithoutContactInput[]
    connectOrCreate?: SaleOrderCreateOrConnectWithoutContactInput | SaleOrderCreateOrConnectWithoutContactInput[]
    createMany?: SaleOrderCreateManyContactInputEnvelope
    connect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
  }

  export type PurchaseOrderUncheckedCreateNestedManyWithoutContactInput = {
    create?: XOR<PurchaseOrderCreateWithoutContactInput, PurchaseOrderUncheckedCreateWithoutContactInput> | PurchaseOrderCreateWithoutContactInput[] | PurchaseOrderUncheckedCreateWithoutContactInput[]
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutContactInput | PurchaseOrderCreateOrConnectWithoutContactInput[]
    createMany?: PurchaseOrderCreateManyContactInputEnvelope
    connect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
  }

  export type SaleOrderUpdateManyWithoutContactNestedInput = {
    create?: XOR<SaleOrderCreateWithoutContactInput, SaleOrderUncheckedCreateWithoutContactInput> | SaleOrderCreateWithoutContactInput[] | SaleOrderUncheckedCreateWithoutContactInput[]
    connectOrCreate?: SaleOrderCreateOrConnectWithoutContactInput | SaleOrderCreateOrConnectWithoutContactInput[]
    upsert?: SaleOrderUpsertWithWhereUniqueWithoutContactInput | SaleOrderUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: SaleOrderCreateManyContactInputEnvelope
    set?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    disconnect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    delete?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    connect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    update?: SaleOrderUpdateWithWhereUniqueWithoutContactInput | SaleOrderUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: SaleOrderUpdateManyWithWhereWithoutContactInput | SaleOrderUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: SaleOrderScalarWhereInput | SaleOrderScalarWhereInput[]
  }

  export type PurchaseOrderUpdateManyWithoutContactNestedInput = {
    create?: XOR<PurchaseOrderCreateWithoutContactInput, PurchaseOrderUncheckedCreateWithoutContactInput> | PurchaseOrderCreateWithoutContactInput[] | PurchaseOrderUncheckedCreateWithoutContactInput[]
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutContactInput | PurchaseOrderCreateOrConnectWithoutContactInput[]
    upsert?: PurchaseOrderUpsertWithWhereUniqueWithoutContactInput | PurchaseOrderUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: PurchaseOrderCreateManyContactInputEnvelope
    set?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    disconnect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    delete?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    connect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    update?: PurchaseOrderUpdateWithWhereUniqueWithoutContactInput | PurchaseOrderUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: PurchaseOrderUpdateManyWithWhereWithoutContactInput | PurchaseOrderUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: PurchaseOrderScalarWhereInput | PurchaseOrderScalarWhereInput[]
  }

  export type SaleOrderUncheckedUpdateManyWithoutContactNestedInput = {
    create?: XOR<SaleOrderCreateWithoutContactInput, SaleOrderUncheckedCreateWithoutContactInput> | SaleOrderCreateWithoutContactInput[] | SaleOrderUncheckedCreateWithoutContactInput[]
    connectOrCreate?: SaleOrderCreateOrConnectWithoutContactInput | SaleOrderCreateOrConnectWithoutContactInput[]
    upsert?: SaleOrderUpsertWithWhereUniqueWithoutContactInput | SaleOrderUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: SaleOrderCreateManyContactInputEnvelope
    set?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    disconnect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    delete?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    connect?: SaleOrderWhereUniqueInput | SaleOrderWhereUniqueInput[]
    update?: SaleOrderUpdateWithWhereUniqueWithoutContactInput | SaleOrderUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: SaleOrderUpdateManyWithWhereWithoutContactInput | SaleOrderUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: SaleOrderScalarWhereInput | SaleOrderScalarWhereInput[]
  }

  export type PurchaseOrderUncheckedUpdateManyWithoutContactNestedInput = {
    create?: XOR<PurchaseOrderCreateWithoutContactInput, PurchaseOrderUncheckedCreateWithoutContactInput> | PurchaseOrderCreateWithoutContactInput[] | PurchaseOrderUncheckedCreateWithoutContactInput[]
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutContactInput | PurchaseOrderCreateOrConnectWithoutContactInput[]
    upsert?: PurchaseOrderUpsertWithWhereUniqueWithoutContactInput | PurchaseOrderUpsertWithWhereUniqueWithoutContactInput[]
    createMany?: PurchaseOrderCreateManyContactInputEnvelope
    set?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    disconnect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    delete?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    connect?: PurchaseOrderWhereUniqueInput | PurchaseOrderWhereUniqueInput[]
    update?: PurchaseOrderUpdateWithWhereUniqueWithoutContactInput | PurchaseOrderUpdateWithWhereUniqueWithoutContactInput[]
    updateMany?: PurchaseOrderUpdateManyWithWhereWithoutContactInput | PurchaseOrderUpdateManyWithWhereWithoutContactInput[]
    deleteMany?: PurchaseOrderScalarWhereInput | PurchaseOrderScalarWhereInput[]
  }

  export type ContactCreateNestedOneWithoutSaleOrdersInput = {
    create?: XOR<ContactCreateWithoutSaleOrdersInput, ContactUncheckedCreateWithoutSaleOrdersInput>
    connectOrCreate?: ContactCreateOrConnectWithoutSaleOrdersInput
    connect?: ContactWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutAssignedSaleOrdersInput = {
    create?: XOR<UserCreateWithoutAssignedSaleOrdersInput, UserUncheckedCreateWithoutAssignedSaleOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutAssignedSaleOrdersInput
    connect?: UserWhereUniqueInput
  }

  export type SaleOrderLineCreateNestedManyWithoutSaleOrderInput = {
    create?: XOR<SaleOrderLineCreateWithoutSaleOrderInput, SaleOrderLineUncheckedCreateWithoutSaleOrderInput> | SaleOrderLineCreateWithoutSaleOrderInput[] | SaleOrderLineUncheckedCreateWithoutSaleOrderInput[]
    connectOrCreate?: SaleOrderLineCreateOrConnectWithoutSaleOrderInput | SaleOrderLineCreateOrConnectWithoutSaleOrderInput[]
    createMany?: SaleOrderLineCreateManySaleOrderInputEnvelope
    connect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
  }

  export type SaleOrderLineUncheckedCreateNestedManyWithoutSaleOrderInput = {
    create?: XOR<SaleOrderLineCreateWithoutSaleOrderInput, SaleOrderLineUncheckedCreateWithoutSaleOrderInput> | SaleOrderLineCreateWithoutSaleOrderInput[] | SaleOrderLineUncheckedCreateWithoutSaleOrderInput[]
    connectOrCreate?: SaleOrderLineCreateOrConnectWithoutSaleOrderInput | SaleOrderLineCreateOrConnectWithoutSaleOrderInput[]
    createMany?: SaleOrderLineCreateManySaleOrderInputEnvelope
    connect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
  }

  export type EnumSaleOrderStatusFieldUpdateOperationsInput = {
    set?: $Enums.SaleOrderStatus
  }

  export type ContactUpdateOneRequiredWithoutSaleOrdersNestedInput = {
    create?: XOR<ContactCreateWithoutSaleOrdersInput, ContactUncheckedCreateWithoutSaleOrdersInput>
    connectOrCreate?: ContactCreateOrConnectWithoutSaleOrdersInput
    upsert?: ContactUpsertWithoutSaleOrdersInput
    connect?: ContactWhereUniqueInput
    update?: XOR<XOR<ContactUpdateToOneWithWhereWithoutSaleOrdersInput, ContactUpdateWithoutSaleOrdersInput>, ContactUncheckedUpdateWithoutSaleOrdersInput>
  }

  export type UserUpdateOneRequiredWithoutAssignedSaleOrdersNestedInput = {
    create?: XOR<UserCreateWithoutAssignedSaleOrdersInput, UserUncheckedCreateWithoutAssignedSaleOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutAssignedSaleOrdersInput
    upsert?: UserUpsertWithoutAssignedSaleOrdersInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAssignedSaleOrdersInput, UserUpdateWithoutAssignedSaleOrdersInput>, UserUncheckedUpdateWithoutAssignedSaleOrdersInput>
  }

  export type SaleOrderLineUpdateManyWithoutSaleOrderNestedInput = {
    create?: XOR<SaleOrderLineCreateWithoutSaleOrderInput, SaleOrderLineUncheckedCreateWithoutSaleOrderInput> | SaleOrderLineCreateWithoutSaleOrderInput[] | SaleOrderLineUncheckedCreateWithoutSaleOrderInput[]
    connectOrCreate?: SaleOrderLineCreateOrConnectWithoutSaleOrderInput | SaleOrderLineCreateOrConnectWithoutSaleOrderInput[]
    upsert?: SaleOrderLineUpsertWithWhereUniqueWithoutSaleOrderInput | SaleOrderLineUpsertWithWhereUniqueWithoutSaleOrderInput[]
    createMany?: SaleOrderLineCreateManySaleOrderInputEnvelope
    set?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    disconnect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    delete?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    connect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    update?: SaleOrderLineUpdateWithWhereUniqueWithoutSaleOrderInput | SaleOrderLineUpdateWithWhereUniqueWithoutSaleOrderInput[]
    updateMany?: SaleOrderLineUpdateManyWithWhereWithoutSaleOrderInput | SaleOrderLineUpdateManyWithWhereWithoutSaleOrderInput[]
    deleteMany?: SaleOrderLineScalarWhereInput | SaleOrderLineScalarWhereInput[]
  }

  export type SaleOrderLineUncheckedUpdateManyWithoutSaleOrderNestedInput = {
    create?: XOR<SaleOrderLineCreateWithoutSaleOrderInput, SaleOrderLineUncheckedCreateWithoutSaleOrderInput> | SaleOrderLineCreateWithoutSaleOrderInput[] | SaleOrderLineUncheckedCreateWithoutSaleOrderInput[]
    connectOrCreate?: SaleOrderLineCreateOrConnectWithoutSaleOrderInput | SaleOrderLineCreateOrConnectWithoutSaleOrderInput[]
    upsert?: SaleOrderLineUpsertWithWhereUniqueWithoutSaleOrderInput | SaleOrderLineUpsertWithWhereUniqueWithoutSaleOrderInput[]
    createMany?: SaleOrderLineCreateManySaleOrderInputEnvelope
    set?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    disconnect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    delete?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    connect?: SaleOrderLineWhereUniqueInput | SaleOrderLineWhereUniqueInput[]
    update?: SaleOrderLineUpdateWithWhereUniqueWithoutSaleOrderInput | SaleOrderLineUpdateWithWhereUniqueWithoutSaleOrderInput[]
    updateMany?: SaleOrderLineUpdateManyWithWhereWithoutSaleOrderInput | SaleOrderLineUpdateManyWithWhereWithoutSaleOrderInput[]
    deleteMany?: SaleOrderLineScalarWhereInput | SaleOrderLineScalarWhereInput[]
  }

  export type SaleOrderCreateNestedOneWithoutLinesInput = {
    create?: XOR<SaleOrderCreateWithoutLinesInput, SaleOrderUncheckedCreateWithoutLinesInput>
    connectOrCreate?: SaleOrderCreateOrConnectWithoutLinesInput
    connect?: SaleOrderWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutSaleOrderLinesInput = {
    create?: XOR<ProductCreateWithoutSaleOrderLinesInput, ProductUncheckedCreateWithoutSaleOrderLinesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutSaleOrderLinesInput
    connect?: ProductWhereUniqueInput
  }

  export type SaleOrderUpdateOneRequiredWithoutLinesNestedInput = {
    create?: XOR<SaleOrderCreateWithoutLinesInput, SaleOrderUncheckedCreateWithoutLinesInput>
    connectOrCreate?: SaleOrderCreateOrConnectWithoutLinesInput
    upsert?: SaleOrderUpsertWithoutLinesInput
    connect?: SaleOrderWhereUniqueInput
    update?: XOR<XOR<SaleOrderUpdateToOneWithWhereWithoutLinesInput, SaleOrderUpdateWithoutLinesInput>, SaleOrderUncheckedUpdateWithoutLinesInput>
  }

  export type ProductUpdateOneRequiredWithoutSaleOrderLinesNestedInput = {
    create?: XOR<ProductCreateWithoutSaleOrderLinesInput, ProductUncheckedCreateWithoutSaleOrderLinesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutSaleOrderLinesInput
    upsert?: ProductUpsertWithoutSaleOrderLinesInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutSaleOrderLinesInput, ProductUpdateWithoutSaleOrderLinesInput>, ProductUncheckedUpdateWithoutSaleOrderLinesInput>
  }

  export type ContactCreateNestedOneWithoutPurchaseOrdersInput = {
    create?: XOR<ContactCreateWithoutPurchaseOrdersInput, ContactUncheckedCreateWithoutPurchaseOrdersInput>
    connectOrCreate?: ContactCreateOrConnectWithoutPurchaseOrdersInput
    connect?: ContactWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutAssignedPurchaseOrdersInput = {
    create?: XOR<UserCreateWithoutAssignedPurchaseOrdersInput, UserUncheckedCreateWithoutAssignedPurchaseOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutAssignedPurchaseOrdersInput
    connect?: UserWhereUniqueInput
  }

  export type PurchaseOrderLineCreateNestedManyWithoutPurchaseOrderInput = {
    create?: XOR<PurchaseOrderLineCreateWithoutPurchaseOrderInput, PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput> | PurchaseOrderLineCreateWithoutPurchaseOrderInput[] | PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput[]
    connectOrCreate?: PurchaseOrderLineCreateOrConnectWithoutPurchaseOrderInput | PurchaseOrderLineCreateOrConnectWithoutPurchaseOrderInput[]
    createMany?: PurchaseOrderLineCreateManyPurchaseOrderInputEnvelope
    connect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
  }

  export type PurchaseOrderLineUncheckedCreateNestedManyWithoutPurchaseOrderInput = {
    create?: XOR<PurchaseOrderLineCreateWithoutPurchaseOrderInput, PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput> | PurchaseOrderLineCreateWithoutPurchaseOrderInput[] | PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput[]
    connectOrCreate?: PurchaseOrderLineCreateOrConnectWithoutPurchaseOrderInput | PurchaseOrderLineCreateOrConnectWithoutPurchaseOrderInput[]
    createMany?: PurchaseOrderLineCreateManyPurchaseOrderInputEnvelope
    connect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
  }

  export type EnumPurchaseOrderStatusFieldUpdateOperationsInput = {
    set?: $Enums.PurchaseOrderStatus
  }

  export type ContactUpdateOneRequiredWithoutPurchaseOrdersNestedInput = {
    create?: XOR<ContactCreateWithoutPurchaseOrdersInput, ContactUncheckedCreateWithoutPurchaseOrdersInput>
    connectOrCreate?: ContactCreateOrConnectWithoutPurchaseOrdersInput
    upsert?: ContactUpsertWithoutPurchaseOrdersInput
    connect?: ContactWhereUniqueInput
    update?: XOR<XOR<ContactUpdateToOneWithWhereWithoutPurchaseOrdersInput, ContactUpdateWithoutPurchaseOrdersInput>, ContactUncheckedUpdateWithoutPurchaseOrdersInput>
  }

  export type UserUpdateOneRequiredWithoutAssignedPurchaseOrdersNestedInput = {
    create?: XOR<UserCreateWithoutAssignedPurchaseOrdersInput, UserUncheckedCreateWithoutAssignedPurchaseOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutAssignedPurchaseOrdersInput
    upsert?: UserUpsertWithoutAssignedPurchaseOrdersInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAssignedPurchaseOrdersInput, UserUpdateWithoutAssignedPurchaseOrdersInput>, UserUncheckedUpdateWithoutAssignedPurchaseOrdersInput>
  }

  export type PurchaseOrderLineUpdateManyWithoutPurchaseOrderNestedInput = {
    create?: XOR<PurchaseOrderLineCreateWithoutPurchaseOrderInput, PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput> | PurchaseOrderLineCreateWithoutPurchaseOrderInput[] | PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput[]
    connectOrCreate?: PurchaseOrderLineCreateOrConnectWithoutPurchaseOrderInput | PurchaseOrderLineCreateOrConnectWithoutPurchaseOrderInput[]
    upsert?: PurchaseOrderLineUpsertWithWhereUniqueWithoutPurchaseOrderInput | PurchaseOrderLineUpsertWithWhereUniqueWithoutPurchaseOrderInput[]
    createMany?: PurchaseOrderLineCreateManyPurchaseOrderInputEnvelope
    set?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    disconnect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    delete?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    connect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    update?: PurchaseOrderLineUpdateWithWhereUniqueWithoutPurchaseOrderInput | PurchaseOrderLineUpdateWithWhereUniqueWithoutPurchaseOrderInput[]
    updateMany?: PurchaseOrderLineUpdateManyWithWhereWithoutPurchaseOrderInput | PurchaseOrderLineUpdateManyWithWhereWithoutPurchaseOrderInput[]
    deleteMany?: PurchaseOrderLineScalarWhereInput | PurchaseOrderLineScalarWhereInput[]
  }

  export type PurchaseOrderLineUncheckedUpdateManyWithoutPurchaseOrderNestedInput = {
    create?: XOR<PurchaseOrderLineCreateWithoutPurchaseOrderInput, PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput> | PurchaseOrderLineCreateWithoutPurchaseOrderInput[] | PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput[]
    connectOrCreate?: PurchaseOrderLineCreateOrConnectWithoutPurchaseOrderInput | PurchaseOrderLineCreateOrConnectWithoutPurchaseOrderInput[]
    upsert?: PurchaseOrderLineUpsertWithWhereUniqueWithoutPurchaseOrderInput | PurchaseOrderLineUpsertWithWhereUniqueWithoutPurchaseOrderInput[]
    createMany?: PurchaseOrderLineCreateManyPurchaseOrderInputEnvelope
    set?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    disconnect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    delete?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    connect?: PurchaseOrderLineWhereUniqueInput | PurchaseOrderLineWhereUniqueInput[]
    update?: PurchaseOrderLineUpdateWithWhereUniqueWithoutPurchaseOrderInput | PurchaseOrderLineUpdateWithWhereUniqueWithoutPurchaseOrderInput[]
    updateMany?: PurchaseOrderLineUpdateManyWithWhereWithoutPurchaseOrderInput | PurchaseOrderLineUpdateManyWithWhereWithoutPurchaseOrderInput[]
    deleteMany?: PurchaseOrderLineScalarWhereInput | PurchaseOrderLineScalarWhereInput[]
  }

  export type PurchaseOrderCreateNestedOneWithoutLinesInput = {
    create?: XOR<PurchaseOrderCreateWithoutLinesInput, PurchaseOrderUncheckedCreateWithoutLinesInput>
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutLinesInput
    connect?: PurchaseOrderWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutPurchaseOrderLinesInput = {
    create?: XOR<ProductCreateWithoutPurchaseOrderLinesInput, ProductUncheckedCreateWithoutPurchaseOrderLinesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutPurchaseOrderLinesInput
    connect?: ProductWhereUniqueInput
  }

  export type PurchaseOrderUpdateOneRequiredWithoutLinesNestedInput = {
    create?: XOR<PurchaseOrderCreateWithoutLinesInput, PurchaseOrderUncheckedCreateWithoutLinesInput>
    connectOrCreate?: PurchaseOrderCreateOrConnectWithoutLinesInput
    upsert?: PurchaseOrderUpsertWithoutLinesInput
    connect?: PurchaseOrderWhereUniqueInput
    update?: XOR<XOR<PurchaseOrderUpdateToOneWithWhereWithoutLinesInput, PurchaseOrderUpdateWithoutLinesInput>, PurchaseOrderUncheckedUpdateWithoutLinesInput>
  }

  export type ProductUpdateOneRequiredWithoutPurchaseOrderLinesNestedInput = {
    create?: XOR<ProductCreateWithoutPurchaseOrderLinesInput, ProductUncheckedCreateWithoutPurchaseOrderLinesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutPurchaseOrderLinesInput
    upsert?: ProductUpsertWithoutPurchaseOrderLinesInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutPurchaseOrderLinesInput, ProductUpdateWithoutPurchaseOrderLinesInput>, ProductUncheckedUpdateWithoutPurchaseOrderLinesInput>
  }

  export type ProductCreateNestedOneWithoutBomsInput = {
    create?: XOR<ProductCreateWithoutBomsInput, ProductUncheckedCreateWithoutBomsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutBomsInput
    connect?: ProductWhereUniqueInput
  }

  export type BOMLineCreateNestedManyWithoutBomInput = {
    create?: XOR<BOMLineCreateWithoutBomInput, BOMLineUncheckedCreateWithoutBomInput> | BOMLineCreateWithoutBomInput[] | BOMLineUncheckedCreateWithoutBomInput[]
    connectOrCreate?: BOMLineCreateOrConnectWithoutBomInput | BOMLineCreateOrConnectWithoutBomInput[]
    createMany?: BOMLineCreateManyBomInputEnvelope
    connect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
  }

  export type ManufacturingOrderCreateNestedManyWithoutBomInput = {
    create?: XOR<ManufacturingOrderCreateWithoutBomInput, ManufacturingOrderUncheckedCreateWithoutBomInput> | ManufacturingOrderCreateWithoutBomInput[] | ManufacturingOrderUncheckedCreateWithoutBomInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutBomInput | ManufacturingOrderCreateOrConnectWithoutBomInput[]
    createMany?: ManufacturingOrderCreateManyBomInputEnvelope
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
  }

  export type BOMLineUncheckedCreateNestedManyWithoutBomInput = {
    create?: XOR<BOMLineCreateWithoutBomInput, BOMLineUncheckedCreateWithoutBomInput> | BOMLineCreateWithoutBomInput[] | BOMLineUncheckedCreateWithoutBomInput[]
    connectOrCreate?: BOMLineCreateOrConnectWithoutBomInput | BOMLineCreateOrConnectWithoutBomInput[]
    createMany?: BOMLineCreateManyBomInputEnvelope
    connect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
  }

  export type ManufacturingOrderUncheckedCreateNestedManyWithoutBomInput = {
    create?: XOR<ManufacturingOrderCreateWithoutBomInput, ManufacturingOrderUncheckedCreateWithoutBomInput> | ManufacturingOrderCreateWithoutBomInput[] | ManufacturingOrderUncheckedCreateWithoutBomInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutBomInput | ManufacturingOrderCreateOrConnectWithoutBomInput[]
    createMany?: ManufacturingOrderCreateManyBomInputEnvelope
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
  }

  export type ProductUpdateOneRequiredWithoutBomsNestedInput = {
    create?: XOR<ProductCreateWithoutBomsInput, ProductUncheckedCreateWithoutBomsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutBomsInput
    upsert?: ProductUpsertWithoutBomsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutBomsInput, ProductUpdateWithoutBomsInput>, ProductUncheckedUpdateWithoutBomsInput>
  }

  export type BOMLineUpdateManyWithoutBomNestedInput = {
    create?: XOR<BOMLineCreateWithoutBomInput, BOMLineUncheckedCreateWithoutBomInput> | BOMLineCreateWithoutBomInput[] | BOMLineUncheckedCreateWithoutBomInput[]
    connectOrCreate?: BOMLineCreateOrConnectWithoutBomInput | BOMLineCreateOrConnectWithoutBomInput[]
    upsert?: BOMLineUpsertWithWhereUniqueWithoutBomInput | BOMLineUpsertWithWhereUniqueWithoutBomInput[]
    createMany?: BOMLineCreateManyBomInputEnvelope
    set?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    disconnect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    delete?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    connect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    update?: BOMLineUpdateWithWhereUniqueWithoutBomInput | BOMLineUpdateWithWhereUniqueWithoutBomInput[]
    updateMany?: BOMLineUpdateManyWithWhereWithoutBomInput | BOMLineUpdateManyWithWhereWithoutBomInput[]
    deleteMany?: BOMLineScalarWhereInput | BOMLineScalarWhereInput[]
  }

  export type ManufacturingOrderUpdateManyWithoutBomNestedInput = {
    create?: XOR<ManufacturingOrderCreateWithoutBomInput, ManufacturingOrderUncheckedCreateWithoutBomInput> | ManufacturingOrderCreateWithoutBomInput[] | ManufacturingOrderUncheckedCreateWithoutBomInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutBomInput | ManufacturingOrderCreateOrConnectWithoutBomInput[]
    upsert?: ManufacturingOrderUpsertWithWhereUniqueWithoutBomInput | ManufacturingOrderUpsertWithWhereUniqueWithoutBomInput[]
    createMany?: ManufacturingOrderCreateManyBomInputEnvelope
    set?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    disconnect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    delete?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    update?: ManufacturingOrderUpdateWithWhereUniqueWithoutBomInput | ManufacturingOrderUpdateWithWhereUniqueWithoutBomInput[]
    updateMany?: ManufacturingOrderUpdateManyWithWhereWithoutBomInput | ManufacturingOrderUpdateManyWithWhereWithoutBomInput[]
    deleteMany?: ManufacturingOrderScalarWhereInput | ManufacturingOrderScalarWhereInput[]
  }

  export type BOMLineUncheckedUpdateManyWithoutBomNestedInput = {
    create?: XOR<BOMLineCreateWithoutBomInput, BOMLineUncheckedCreateWithoutBomInput> | BOMLineCreateWithoutBomInput[] | BOMLineUncheckedCreateWithoutBomInput[]
    connectOrCreate?: BOMLineCreateOrConnectWithoutBomInput | BOMLineCreateOrConnectWithoutBomInput[]
    upsert?: BOMLineUpsertWithWhereUniqueWithoutBomInput | BOMLineUpsertWithWhereUniqueWithoutBomInput[]
    createMany?: BOMLineCreateManyBomInputEnvelope
    set?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    disconnect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    delete?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    connect?: BOMLineWhereUniqueInput | BOMLineWhereUniqueInput[]
    update?: BOMLineUpdateWithWhereUniqueWithoutBomInput | BOMLineUpdateWithWhereUniqueWithoutBomInput[]
    updateMany?: BOMLineUpdateManyWithWhereWithoutBomInput | BOMLineUpdateManyWithWhereWithoutBomInput[]
    deleteMany?: BOMLineScalarWhereInput | BOMLineScalarWhereInput[]
  }

  export type ManufacturingOrderUncheckedUpdateManyWithoutBomNestedInput = {
    create?: XOR<ManufacturingOrderCreateWithoutBomInput, ManufacturingOrderUncheckedCreateWithoutBomInput> | ManufacturingOrderCreateWithoutBomInput[] | ManufacturingOrderUncheckedCreateWithoutBomInput[]
    connectOrCreate?: ManufacturingOrderCreateOrConnectWithoutBomInput | ManufacturingOrderCreateOrConnectWithoutBomInput[]
    upsert?: ManufacturingOrderUpsertWithWhereUniqueWithoutBomInput | ManufacturingOrderUpsertWithWhereUniqueWithoutBomInput[]
    createMany?: ManufacturingOrderCreateManyBomInputEnvelope
    set?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    disconnect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    delete?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    connect?: ManufacturingOrderWhereUniqueInput | ManufacturingOrderWhereUniqueInput[]
    update?: ManufacturingOrderUpdateWithWhereUniqueWithoutBomInput | ManufacturingOrderUpdateWithWhereUniqueWithoutBomInput[]
    updateMany?: ManufacturingOrderUpdateManyWithWhereWithoutBomInput | ManufacturingOrderUpdateManyWithWhereWithoutBomInput[]
    deleteMany?: ManufacturingOrderScalarWhereInput | ManufacturingOrderScalarWhereInput[]
  }

  export type BillOfMaterialCreateNestedOneWithoutLinesInput = {
    create?: XOR<BillOfMaterialCreateWithoutLinesInput, BillOfMaterialUncheckedCreateWithoutLinesInput>
    connectOrCreate?: BillOfMaterialCreateOrConnectWithoutLinesInput
    connect?: BillOfMaterialWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutBomLinesInput = {
    create?: XOR<ProductCreateWithoutBomLinesInput, ProductUncheckedCreateWithoutBomLinesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutBomLinesInput
    connect?: ProductWhereUniqueInput
  }

  export type BillOfMaterialUpdateOneRequiredWithoutLinesNestedInput = {
    create?: XOR<BillOfMaterialCreateWithoutLinesInput, BillOfMaterialUncheckedCreateWithoutLinesInput>
    connectOrCreate?: BillOfMaterialCreateOrConnectWithoutLinesInput
    upsert?: BillOfMaterialUpsertWithoutLinesInput
    connect?: BillOfMaterialWhereUniqueInput
    update?: XOR<XOR<BillOfMaterialUpdateToOneWithWhereWithoutLinesInput, BillOfMaterialUpdateWithoutLinesInput>, BillOfMaterialUncheckedUpdateWithoutLinesInput>
  }

  export type ProductUpdateOneRequiredWithoutBomLinesNestedInput = {
    create?: XOR<ProductCreateWithoutBomLinesInput, ProductUncheckedCreateWithoutBomLinesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutBomLinesInput
    upsert?: ProductUpsertWithoutBomLinesInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutBomLinesInput, ProductUpdateWithoutBomLinesInput>, ProductUncheckedUpdateWithoutBomLinesInput>
  }

  export type ProductCreateNestedOneWithoutManufacturingOrdersInput = {
    create?: XOR<ProductCreateWithoutManufacturingOrdersInput, ProductUncheckedCreateWithoutManufacturingOrdersInput>
    connectOrCreate?: ProductCreateOrConnectWithoutManufacturingOrdersInput
    connect?: ProductWhereUniqueInput
  }

  export type BillOfMaterialCreateNestedOneWithoutManufacturingOrdersInput = {
    create?: XOR<BillOfMaterialCreateWithoutManufacturingOrdersInput, BillOfMaterialUncheckedCreateWithoutManufacturingOrdersInput>
    connectOrCreate?: BillOfMaterialCreateOrConnectWithoutManufacturingOrdersInput
    connect?: BillOfMaterialWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutAssignedManufacturingOrdersInput = {
    create?: XOR<UserCreateWithoutAssignedManufacturingOrdersInput, UserUncheckedCreateWithoutAssignedManufacturingOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutAssignedManufacturingOrdersInput
    connect?: UserWhereUniqueInput
  }

  export type EnumManufacturingOrderStatusFieldUpdateOperationsInput = {
    set?: $Enums.ManufacturingOrderStatus
  }

  export type ProductUpdateOneRequiredWithoutManufacturingOrdersNestedInput = {
    create?: XOR<ProductCreateWithoutManufacturingOrdersInput, ProductUncheckedCreateWithoutManufacturingOrdersInput>
    connectOrCreate?: ProductCreateOrConnectWithoutManufacturingOrdersInput
    upsert?: ProductUpsertWithoutManufacturingOrdersInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutManufacturingOrdersInput, ProductUpdateWithoutManufacturingOrdersInput>, ProductUncheckedUpdateWithoutManufacturingOrdersInput>
  }

  export type BillOfMaterialUpdateOneWithoutManufacturingOrdersNestedInput = {
    create?: XOR<BillOfMaterialCreateWithoutManufacturingOrdersInput, BillOfMaterialUncheckedCreateWithoutManufacturingOrdersInput>
    connectOrCreate?: BillOfMaterialCreateOrConnectWithoutManufacturingOrdersInput
    upsert?: BillOfMaterialUpsertWithoutManufacturingOrdersInput
    disconnect?: BillOfMaterialWhereInput | boolean
    delete?: BillOfMaterialWhereInput | boolean
    connect?: BillOfMaterialWhereUniqueInput
    update?: XOR<XOR<BillOfMaterialUpdateToOneWithWhereWithoutManufacturingOrdersInput, BillOfMaterialUpdateWithoutManufacturingOrdersInput>, BillOfMaterialUncheckedUpdateWithoutManufacturingOrdersInput>
  }

  export type UserUpdateOneRequiredWithoutAssignedManufacturingOrdersNestedInput = {
    create?: XOR<UserCreateWithoutAssignedManufacturingOrdersInput, UserUncheckedCreateWithoutAssignedManufacturingOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutAssignedManufacturingOrdersInput
    upsert?: UserUpsertWithoutAssignedManufacturingOrdersInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAssignedManufacturingOrdersInput, UserUpdateWithoutAssignedManufacturingOrdersInput>, UserUncheckedUpdateWithoutAssignedManufacturingOrdersInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserCreateNestedOneWithoutAuditLogsInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutAuditLogsNestedInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    upsert?: UserUpsertWithoutAuditLogsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAuditLogsInput, UserUpdateWithoutAuditLogsInput>, UserUncheckedUpdateWithoutAuditLogsInput>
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

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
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

  export type NestedEnumProcurementTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ProcurementType | EnumProcurementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ProcurementType[] | ListEnumProcurementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProcurementType[] | ListEnumProcurementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumProcurementTypeFilter<$PrismaModel> | $Enums.ProcurementType
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedEnumProcurementTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProcurementType | EnumProcurementTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ProcurementType[] | ListEnumProcurementTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProcurementType[] | ListEnumProcurementTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumProcurementTypeWithAggregatesFilter<$PrismaModel> | $Enums.ProcurementType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProcurementTypeFilter<$PrismaModel>
    _max?: NestedEnumProcurementTypeFilter<$PrismaModel>
  }

  export type NestedEnumSaleOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SaleOrderStatus | EnumSaleOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SaleOrderStatus[] | ListEnumSaleOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SaleOrderStatus[] | ListEnumSaleOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSaleOrderStatusFilter<$PrismaModel> | $Enums.SaleOrderStatus
  }

  export type NestedEnumSaleOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SaleOrderStatus | EnumSaleOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SaleOrderStatus[] | ListEnumSaleOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SaleOrderStatus[] | ListEnumSaleOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSaleOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.SaleOrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSaleOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumSaleOrderStatusFilter<$PrismaModel>
  }

  export type NestedEnumPurchaseOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PurchaseOrderStatus | EnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PurchaseOrderStatus[] | ListEnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PurchaseOrderStatus[] | ListEnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPurchaseOrderStatusFilter<$PrismaModel> | $Enums.PurchaseOrderStatus
  }

  export type NestedEnumPurchaseOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PurchaseOrderStatus | EnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PurchaseOrderStatus[] | ListEnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PurchaseOrderStatus[] | ListEnumPurchaseOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPurchaseOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.PurchaseOrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPurchaseOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumPurchaseOrderStatusFilter<$PrismaModel>
  }

  export type NestedEnumManufacturingOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ManufacturingOrderStatus | EnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ManufacturingOrderStatus[] | ListEnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ManufacturingOrderStatus[] | ListEnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumManufacturingOrderStatusFilter<$PrismaModel> | $Enums.ManufacturingOrderStatus
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumManufacturingOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ManufacturingOrderStatus | EnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ManufacturingOrderStatus[] | ListEnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ManufacturingOrderStatus[] | ListEnumManufacturingOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumManufacturingOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.ManufacturingOrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumManufacturingOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumManufacturingOrderStatusFilter<$PrismaModel>
  }

  export type SaleOrderCreateWithoutAssignedUserInput = {
    reference: string
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    contact: ContactCreateNestedOneWithoutSaleOrdersInput
    lines?: SaleOrderLineCreateNestedManyWithoutSaleOrderInput
  }

  export type SaleOrderUncheckedCreateWithoutAssignedUserInput = {
    id?: number
    reference: string
    contactId: number
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: SaleOrderLineUncheckedCreateNestedManyWithoutSaleOrderInput
  }

  export type SaleOrderCreateOrConnectWithoutAssignedUserInput = {
    where: SaleOrderWhereUniqueInput
    create: XOR<SaleOrderCreateWithoutAssignedUserInput, SaleOrderUncheckedCreateWithoutAssignedUserInput>
  }

  export type SaleOrderCreateManyAssignedUserInputEnvelope = {
    data: SaleOrderCreateManyAssignedUserInput | SaleOrderCreateManyAssignedUserInput[]
    skipDuplicates?: boolean
  }

  export type PurchaseOrderCreateWithoutAssignedUserInput = {
    reference: string
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    contact: ContactCreateNestedOneWithoutPurchaseOrdersInput
    lines?: PurchaseOrderLineCreateNestedManyWithoutPurchaseOrderInput
  }

  export type PurchaseOrderUncheckedCreateWithoutAssignedUserInput = {
    id?: number
    reference: string
    contactId: number
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: PurchaseOrderLineUncheckedCreateNestedManyWithoutPurchaseOrderInput
  }

  export type PurchaseOrderCreateOrConnectWithoutAssignedUserInput = {
    where: PurchaseOrderWhereUniqueInput
    create: XOR<PurchaseOrderCreateWithoutAssignedUserInput, PurchaseOrderUncheckedCreateWithoutAssignedUserInput>
  }

  export type PurchaseOrderCreateManyAssignedUserInputEnvelope = {
    data: PurchaseOrderCreateManyAssignedUserInput | PurchaseOrderCreateManyAssignedUserInput[]
    skipDuplicates?: boolean
  }

  export type ManufacturingOrderCreateWithoutAssignedUserInput = {
    reference: string
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutManufacturingOrdersInput
    bom?: BillOfMaterialCreateNestedOneWithoutManufacturingOrdersInput
  }

  export type ManufacturingOrderUncheckedCreateWithoutAssignedUserInput = {
    id?: number
    reference: string
    productId: number
    bomId?: number | null
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ManufacturingOrderCreateOrConnectWithoutAssignedUserInput = {
    where: ManufacturingOrderWhereUniqueInput
    create: XOR<ManufacturingOrderCreateWithoutAssignedUserInput, ManufacturingOrderUncheckedCreateWithoutAssignedUserInput>
  }

  export type ManufacturingOrderCreateManyAssignedUserInputEnvelope = {
    data: ManufacturingOrderCreateManyAssignedUserInput | ManufacturingOrderCreateManyAssignedUserInput[]
    skipDuplicates?: boolean
  }

  export type AuditLogCreateWithoutUserInput = {
    action: string
    module: string
    reference?: string | null
    details?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUncheckedCreateWithoutUserInput = {
    id?: number
    action: string
    module: string
    reference?: string | null
    details?: string | null
    createdAt?: Date | string
  }

  export type AuditLogCreateOrConnectWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    create: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuditLogCreateManyUserInputEnvelope = {
    data: AuditLogCreateManyUserInput | AuditLogCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SaleOrderUpsertWithWhereUniqueWithoutAssignedUserInput = {
    where: SaleOrderWhereUniqueInput
    update: XOR<SaleOrderUpdateWithoutAssignedUserInput, SaleOrderUncheckedUpdateWithoutAssignedUserInput>
    create: XOR<SaleOrderCreateWithoutAssignedUserInput, SaleOrderUncheckedCreateWithoutAssignedUserInput>
  }

  export type SaleOrderUpdateWithWhereUniqueWithoutAssignedUserInput = {
    where: SaleOrderWhereUniqueInput
    data: XOR<SaleOrderUpdateWithoutAssignedUserInput, SaleOrderUncheckedUpdateWithoutAssignedUserInput>
  }

  export type SaleOrderUpdateManyWithWhereWithoutAssignedUserInput = {
    where: SaleOrderScalarWhereInput
    data: XOR<SaleOrderUpdateManyMutationInput, SaleOrderUncheckedUpdateManyWithoutAssignedUserInput>
  }

  export type SaleOrderScalarWhereInput = {
    AND?: SaleOrderScalarWhereInput | SaleOrderScalarWhereInput[]
    OR?: SaleOrderScalarWhereInput[]
    NOT?: SaleOrderScalarWhereInput | SaleOrderScalarWhereInput[]
    id?: IntFilter<"SaleOrder"> | number
    reference?: StringFilter<"SaleOrder"> | string
    contactId?: IntFilter<"SaleOrder"> | number
    assignedUserId?: IntFilter<"SaleOrder"> | number
    status?: EnumSaleOrderStatusFilter<"SaleOrder"> | $Enums.SaleOrderStatus
    orderDate?: DateTimeFilter<"SaleOrder"> | Date | string
    deliveryDate?: DateTimeNullableFilter<"SaleOrder"> | Date | string | null
    notes?: StringNullableFilter<"SaleOrder"> | string | null
    createdAt?: DateTimeFilter<"SaleOrder"> | Date | string
    updatedAt?: DateTimeFilter<"SaleOrder"> | Date | string
  }

  export type PurchaseOrderUpsertWithWhereUniqueWithoutAssignedUserInput = {
    where: PurchaseOrderWhereUniqueInput
    update: XOR<PurchaseOrderUpdateWithoutAssignedUserInput, PurchaseOrderUncheckedUpdateWithoutAssignedUserInput>
    create: XOR<PurchaseOrderCreateWithoutAssignedUserInput, PurchaseOrderUncheckedCreateWithoutAssignedUserInput>
  }

  export type PurchaseOrderUpdateWithWhereUniqueWithoutAssignedUserInput = {
    where: PurchaseOrderWhereUniqueInput
    data: XOR<PurchaseOrderUpdateWithoutAssignedUserInput, PurchaseOrderUncheckedUpdateWithoutAssignedUserInput>
  }

  export type PurchaseOrderUpdateManyWithWhereWithoutAssignedUserInput = {
    where: PurchaseOrderScalarWhereInput
    data: XOR<PurchaseOrderUpdateManyMutationInput, PurchaseOrderUncheckedUpdateManyWithoutAssignedUserInput>
  }

  export type PurchaseOrderScalarWhereInput = {
    AND?: PurchaseOrderScalarWhereInput | PurchaseOrderScalarWhereInput[]
    OR?: PurchaseOrderScalarWhereInput[]
    NOT?: PurchaseOrderScalarWhereInput | PurchaseOrderScalarWhereInput[]
    id?: IntFilter<"PurchaseOrder"> | number
    reference?: StringFilter<"PurchaseOrder"> | string
    contactId?: IntFilter<"PurchaseOrder"> | number
    assignedUserId?: IntFilter<"PurchaseOrder"> | number
    status?: EnumPurchaseOrderStatusFilter<"PurchaseOrder"> | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFilter<"PurchaseOrder"> | Date | string
    receiveDate?: DateTimeNullableFilter<"PurchaseOrder"> | Date | string | null
    notes?: StringNullableFilter<"PurchaseOrder"> | string | null
    createdAt?: DateTimeFilter<"PurchaseOrder"> | Date | string
    updatedAt?: DateTimeFilter<"PurchaseOrder"> | Date | string
  }

  export type ManufacturingOrderUpsertWithWhereUniqueWithoutAssignedUserInput = {
    where: ManufacturingOrderWhereUniqueInput
    update: XOR<ManufacturingOrderUpdateWithoutAssignedUserInput, ManufacturingOrderUncheckedUpdateWithoutAssignedUserInput>
    create: XOR<ManufacturingOrderCreateWithoutAssignedUserInput, ManufacturingOrderUncheckedCreateWithoutAssignedUserInput>
  }

  export type ManufacturingOrderUpdateWithWhereUniqueWithoutAssignedUserInput = {
    where: ManufacturingOrderWhereUniqueInput
    data: XOR<ManufacturingOrderUpdateWithoutAssignedUserInput, ManufacturingOrderUncheckedUpdateWithoutAssignedUserInput>
  }

  export type ManufacturingOrderUpdateManyWithWhereWithoutAssignedUserInput = {
    where: ManufacturingOrderScalarWhereInput
    data: XOR<ManufacturingOrderUpdateManyMutationInput, ManufacturingOrderUncheckedUpdateManyWithoutAssignedUserInput>
  }

  export type ManufacturingOrderScalarWhereInput = {
    AND?: ManufacturingOrderScalarWhereInput | ManufacturingOrderScalarWhereInput[]
    OR?: ManufacturingOrderScalarWhereInput[]
    NOT?: ManufacturingOrderScalarWhereInput | ManufacturingOrderScalarWhereInput[]
    id?: IntFilter<"ManufacturingOrder"> | number
    reference?: StringFilter<"ManufacturingOrder"> | string
    productId?: IntFilter<"ManufacturingOrder"> | number
    bomId?: IntNullableFilter<"ManufacturingOrder"> | number | null
    assignedUserId?: IntFilter<"ManufacturingOrder"> | number
    status?: EnumManufacturingOrderStatusFilter<"ManufacturingOrder"> | $Enums.ManufacturingOrderStatus
    quantity?: IntFilter<"ManufacturingOrder"> | number
    scheduledDate?: DateTimeNullableFilter<"ManufacturingOrder"> | Date | string | null
    notes?: StringNullableFilter<"ManufacturingOrder"> | string | null
    createdAt?: DateTimeFilter<"ManufacturingOrder"> | Date | string
    updatedAt?: DateTimeFilter<"ManufacturingOrder"> | Date | string
  }

  export type AuditLogUpsertWithWhereUniqueWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    update: XOR<AuditLogUpdateWithoutUserInput, AuditLogUncheckedUpdateWithoutUserInput>
    create: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuditLogUpdateWithWhereUniqueWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    data: XOR<AuditLogUpdateWithoutUserInput, AuditLogUncheckedUpdateWithoutUserInput>
  }

  export type AuditLogUpdateManyWithWhereWithoutUserInput = {
    where: AuditLogScalarWhereInput
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyWithoutUserInput>
  }

  export type AuditLogScalarWhereInput = {
    AND?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    OR?: AuditLogScalarWhereInput[]
    NOT?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    id?: IntFilter<"AuditLog"> | number
    userId?: IntFilter<"AuditLog"> | number
    action?: StringFilter<"AuditLog"> | string
    module?: StringFilter<"AuditLog"> | string
    reference?: StringNullableFilter<"AuditLog"> | string | null
    details?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type SaleOrderLineCreateWithoutProductInput = {
    quantity?: number
    deliveredQty?: number
    unitPrice?: number
    saleOrder: SaleOrderCreateNestedOneWithoutLinesInput
  }

  export type SaleOrderLineUncheckedCreateWithoutProductInput = {
    id?: number
    saleOrderId: number
    quantity?: number
    deliveredQty?: number
    unitPrice?: number
  }

  export type SaleOrderLineCreateOrConnectWithoutProductInput = {
    where: SaleOrderLineWhereUniqueInput
    create: XOR<SaleOrderLineCreateWithoutProductInput, SaleOrderLineUncheckedCreateWithoutProductInput>
  }

  export type SaleOrderLineCreateManyProductInputEnvelope = {
    data: SaleOrderLineCreateManyProductInput | SaleOrderLineCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type PurchaseOrderLineCreateWithoutProductInput = {
    quantity?: number
    receivedQty?: number
    unitPrice?: number
    purchaseOrder: PurchaseOrderCreateNestedOneWithoutLinesInput
  }

  export type PurchaseOrderLineUncheckedCreateWithoutProductInput = {
    id?: number
    purchaseOrderId: number
    quantity?: number
    receivedQty?: number
    unitPrice?: number
  }

  export type PurchaseOrderLineCreateOrConnectWithoutProductInput = {
    where: PurchaseOrderLineWhereUniqueInput
    create: XOR<PurchaseOrderLineCreateWithoutProductInput, PurchaseOrderLineUncheckedCreateWithoutProductInput>
  }

  export type PurchaseOrderLineCreateManyProductInputEnvelope = {
    data: PurchaseOrderLineCreateManyProductInput | PurchaseOrderLineCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type BillOfMaterialCreateWithoutProductInput = {
    name: string
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: BOMLineCreateNestedManyWithoutBomInput
    manufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutBomInput
  }

  export type BillOfMaterialUncheckedCreateWithoutProductInput = {
    id?: number
    name: string
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: BOMLineUncheckedCreateNestedManyWithoutBomInput
    manufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutBomInput
  }

  export type BillOfMaterialCreateOrConnectWithoutProductInput = {
    where: BillOfMaterialWhereUniqueInput
    create: XOR<BillOfMaterialCreateWithoutProductInput, BillOfMaterialUncheckedCreateWithoutProductInput>
  }

  export type BillOfMaterialCreateManyProductInputEnvelope = {
    data: BillOfMaterialCreateManyProductInput | BillOfMaterialCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type BOMLineCreateWithoutProductInput = {
    quantity?: number
    bom: BillOfMaterialCreateNestedOneWithoutLinesInput
  }

  export type BOMLineUncheckedCreateWithoutProductInput = {
    id?: number
    bomId: number
    quantity?: number
  }

  export type BOMLineCreateOrConnectWithoutProductInput = {
    where: BOMLineWhereUniqueInput
    create: XOR<BOMLineCreateWithoutProductInput, BOMLineUncheckedCreateWithoutProductInput>
  }

  export type BOMLineCreateManyProductInputEnvelope = {
    data: BOMLineCreateManyProductInput | BOMLineCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ManufacturingOrderCreateWithoutProductInput = {
    reference: string
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    bom?: BillOfMaterialCreateNestedOneWithoutManufacturingOrdersInput
    assignedUser: UserCreateNestedOneWithoutAssignedManufacturingOrdersInput
  }

  export type ManufacturingOrderUncheckedCreateWithoutProductInput = {
    id?: number
    reference: string
    bomId?: number | null
    assignedUserId: number
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ManufacturingOrderCreateOrConnectWithoutProductInput = {
    where: ManufacturingOrderWhereUniqueInput
    create: XOR<ManufacturingOrderCreateWithoutProductInput, ManufacturingOrderUncheckedCreateWithoutProductInput>
  }

  export type ManufacturingOrderCreateManyProductInputEnvelope = {
    data: ManufacturingOrderCreateManyProductInput | ManufacturingOrderCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type SaleOrderLineUpsertWithWhereUniqueWithoutProductInput = {
    where: SaleOrderLineWhereUniqueInput
    update: XOR<SaleOrderLineUpdateWithoutProductInput, SaleOrderLineUncheckedUpdateWithoutProductInput>
    create: XOR<SaleOrderLineCreateWithoutProductInput, SaleOrderLineUncheckedCreateWithoutProductInput>
  }

  export type SaleOrderLineUpdateWithWhereUniqueWithoutProductInput = {
    where: SaleOrderLineWhereUniqueInput
    data: XOR<SaleOrderLineUpdateWithoutProductInput, SaleOrderLineUncheckedUpdateWithoutProductInput>
  }

  export type SaleOrderLineUpdateManyWithWhereWithoutProductInput = {
    where: SaleOrderLineScalarWhereInput
    data: XOR<SaleOrderLineUpdateManyMutationInput, SaleOrderLineUncheckedUpdateManyWithoutProductInput>
  }

  export type SaleOrderLineScalarWhereInput = {
    AND?: SaleOrderLineScalarWhereInput | SaleOrderLineScalarWhereInput[]
    OR?: SaleOrderLineScalarWhereInput[]
    NOT?: SaleOrderLineScalarWhereInput | SaleOrderLineScalarWhereInput[]
    id?: IntFilter<"SaleOrderLine"> | number
    saleOrderId?: IntFilter<"SaleOrderLine"> | number
    productId?: IntFilter<"SaleOrderLine"> | number
    quantity?: IntFilter<"SaleOrderLine"> | number
    deliveredQty?: IntFilter<"SaleOrderLine"> | number
    unitPrice?: FloatFilter<"SaleOrderLine"> | number
  }

  export type PurchaseOrderLineUpsertWithWhereUniqueWithoutProductInput = {
    where: PurchaseOrderLineWhereUniqueInput
    update: XOR<PurchaseOrderLineUpdateWithoutProductInput, PurchaseOrderLineUncheckedUpdateWithoutProductInput>
    create: XOR<PurchaseOrderLineCreateWithoutProductInput, PurchaseOrderLineUncheckedCreateWithoutProductInput>
  }

  export type PurchaseOrderLineUpdateWithWhereUniqueWithoutProductInput = {
    where: PurchaseOrderLineWhereUniqueInput
    data: XOR<PurchaseOrderLineUpdateWithoutProductInput, PurchaseOrderLineUncheckedUpdateWithoutProductInput>
  }

  export type PurchaseOrderLineUpdateManyWithWhereWithoutProductInput = {
    where: PurchaseOrderLineScalarWhereInput
    data: XOR<PurchaseOrderLineUpdateManyMutationInput, PurchaseOrderLineUncheckedUpdateManyWithoutProductInput>
  }

  export type PurchaseOrderLineScalarWhereInput = {
    AND?: PurchaseOrderLineScalarWhereInput | PurchaseOrderLineScalarWhereInput[]
    OR?: PurchaseOrderLineScalarWhereInput[]
    NOT?: PurchaseOrderLineScalarWhereInput | PurchaseOrderLineScalarWhereInput[]
    id?: IntFilter<"PurchaseOrderLine"> | number
    purchaseOrderId?: IntFilter<"PurchaseOrderLine"> | number
    productId?: IntFilter<"PurchaseOrderLine"> | number
    quantity?: IntFilter<"PurchaseOrderLine"> | number
    receivedQty?: IntFilter<"PurchaseOrderLine"> | number
    unitPrice?: FloatFilter<"PurchaseOrderLine"> | number
  }

  export type BillOfMaterialUpsertWithWhereUniqueWithoutProductInput = {
    where: BillOfMaterialWhereUniqueInput
    update: XOR<BillOfMaterialUpdateWithoutProductInput, BillOfMaterialUncheckedUpdateWithoutProductInput>
    create: XOR<BillOfMaterialCreateWithoutProductInput, BillOfMaterialUncheckedCreateWithoutProductInput>
  }

  export type BillOfMaterialUpdateWithWhereUniqueWithoutProductInput = {
    where: BillOfMaterialWhereUniqueInput
    data: XOR<BillOfMaterialUpdateWithoutProductInput, BillOfMaterialUncheckedUpdateWithoutProductInput>
  }

  export type BillOfMaterialUpdateManyWithWhereWithoutProductInput = {
    where: BillOfMaterialScalarWhereInput
    data: XOR<BillOfMaterialUpdateManyMutationInput, BillOfMaterialUncheckedUpdateManyWithoutProductInput>
  }

  export type BillOfMaterialScalarWhereInput = {
    AND?: BillOfMaterialScalarWhereInput | BillOfMaterialScalarWhereInput[]
    OR?: BillOfMaterialScalarWhereInput[]
    NOT?: BillOfMaterialScalarWhereInput | BillOfMaterialScalarWhereInput[]
    id?: IntFilter<"BillOfMaterial"> | number
    name?: StringFilter<"BillOfMaterial"> | string
    productId?: IntFilter<"BillOfMaterial"> | number
    quantity?: IntFilter<"BillOfMaterial"> | number
    createdAt?: DateTimeFilter<"BillOfMaterial"> | Date | string
    updatedAt?: DateTimeFilter<"BillOfMaterial"> | Date | string
  }

  export type BOMLineUpsertWithWhereUniqueWithoutProductInput = {
    where: BOMLineWhereUniqueInput
    update: XOR<BOMLineUpdateWithoutProductInput, BOMLineUncheckedUpdateWithoutProductInput>
    create: XOR<BOMLineCreateWithoutProductInput, BOMLineUncheckedCreateWithoutProductInput>
  }

  export type BOMLineUpdateWithWhereUniqueWithoutProductInput = {
    where: BOMLineWhereUniqueInput
    data: XOR<BOMLineUpdateWithoutProductInput, BOMLineUncheckedUpdateWithoutProductInput>
  }

  export type BOMLineUpdateManyWithWhereWithoutProductInput = {
    where: BOMLineScalarWhereInput
    data: XOR<BOMLineUpdateManyMutationInput, BOMLineUncheckedUpdateManyWithoutProductInput>
  }

  export type BOMLineScalarWhereInput = {
    AND?: BOMLineScalarWhereInput | BOMLineScalarWhereInput[]
    OR?: BOMLineScalarWhereInput[]
    NOT?: BOMLineScalarWhereInput | BOMLineScalarWhereInput[]
    id?: IntFilter<"BOMLine"> | number
    bomId?: IntFilter<"BOMLine"> | number
    productId?: IntFilter<"BOMLine"> | number
    quantity?: IntFilter<"BOMLine"> | number
  }

  export type ManufacturingOrderUpsertWithWhereUniqueWithoutProductInput = {
    where: ManufacturingOrderWhereUniqueInput
    update: XOR<ManufacturingOrderUpdateWithoutProductInput, ManufacturingOrderUncheckedUpdateWithoutProductInput>
    create: XOR<ManufacturingOrderCreateWithoutProductInput, ManufacturingOrderUncheckedCreateWithoutProductInput>
  }

  export type ManufacturingOrderUpdateWithWhereUniqueWithoutProductInput = {
    where: ManufacturingOrderWhereUniqueInput
    data: XOR<ManufacturingOrderUpdateWithoutProductInput, ManufacturingOrderUncheckedUpdateWithoutProductInput>
  }

  export type ManufacturingOrderUpdateManyWithWhereWithoutProductInput = {
    where: ManufacturingOrderScalarWhereInput
    data: XOR<ManufacturingOrderUpdateManyMutationInput, ManufacturingOrderUncheckedUpdateManyWithoutProductInput>
  }

  export type SaleOrderCreateWithoutContactInput = {
    reference: string
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedUser: UserCreateNestedOneWithoutAssignedSaleOrdersInput
    lines?: SaleOrderLineCreateNestedManyWithoutSaleOrderInput
  }

  export type SaleOrderUncheckedCreateWithoutContactInput = {
    id?: number
    reference: string
    assignedUserId: number
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: SaleOrderLineUncheckedCreateNestedManyWithoutSaleOrderInput
  }

  export type SaleOrderCreateOrConnectWithoutContactInput = {
    where: SaleOrderWhereUniqueInput
    create: XOR<SaleOrderCreateWithoutContactInput, SaleOrderUncheckedCreateWithoutContactInput>
  }

  export type SaleOrderCreateManyContactInputEnvelope = {
    data: SaleOrderCreateManyContactInput | SaleOrderCreateManyContactInput[]
    skipDuplicates?: boolean
  }

  export type PurchaseOrderCreateWithoutContactInput = {
    reference: string
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedUser: UserCreateNestedOneWithoutAssignedPurchaseOrdersInput
    lines?: PurchaseOrderLineCreateNestedManyWithoutPurchaseOrderInput
  }

  export type PurchaseOrderUncheckedCreateWithoutContactInput = {
    id?: number
    reference: string
    assignedUserId: number
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: PurchaseOrderLineUncheckedCreateNestedManyWithoutPurchaseOrderInput
  }

  export type PurchaseOrderCreateOrConnectWithoutContactInput = {
    where: PurchaseOrderWhereUniqueInput
    create: XOR<PurchaseOrderCreateWithoutContactInput, PurchaseOrderUncheckedCreateWithoutContactInput>
  }

  export type PurchaseOrderCreateManyContactInputEnvelope = {
    data: PurchaseOrderCreateManyContactInput | PurchaseOrderCreateManyContactInput[]
    skipDuplicates?: boolean
  }

  export type SaleOrderUpsertWithWhereUniqueWithoutContactInput = {
    where: SaleOrderWhereUniqueInput
    update: XOR<SaleOrderUpdateWithoutContactInput, SaleOrderUncheckedUpdateWithoutContactInput>
    create: XOR<SaleOrderCreateWithoutContactInput, SaleOrderUncheckedCreateWithoutContactInput>
  }

  export type SaleOrderUpdateWithWhereUniqueWithoutContactInput = {
    where: SaleOrderWhereUniqueInput
    data: XOR<SaleOrderUpdateWithoutContactInput, SaleOrderUncheckedUpdateWithoutContactInput>
  }

  export type SaleOrderUpdateManyWithWhereWithoutContactInput = {
    where: SaleOrderScalarWhereInput
    data: XOR<SaleOrderUpdateManyMutationInput, SaleOrderUncheckedUpdateManyWithoutContactInput>
  }

  export type PurchaseOrderUpsertWithWhereUniqueWithoutContactInput = {
    where: PurchaseOrderWhereUniqueInput
    update: XOR<PurchaseOrderUpdateWithoutContactInput, PurchaseOrderUncheckedUpdateWithoutContactInput>
    create: XOR<PurchaseOrderCreateWithoutContactInput, PurchaseOrderUncheckedCreateWithoutContactInput>
  }

  export type PurchaseOrderUpdateWithWhereUniqueWithoutContactInput = {
    where: PurchaseOrderWhereUniqueInput
    data: XOR<PurchaseOrderUpdateWithoutContactInput, PurchaseOrderUncheckedUpdateWithoutContactInput>
  }

  export type PurchaseOrderUpdateManyWithWhereWithoutContactInput = {
    where: PurchaseOrderScalarWhereInput
    data: XOR<PurchaseOrderUpdateManyMutationInput, PurchaseOrderUncheckedUpdateManyWithoutContactInput>
  }

  export type ContactCreateWithoutSaleOrdersInput = {
    name: string
    email?: string | null
    phone?: string | null
    type?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    purchaseOrders?: PurchaseOrderCreateNestedManyWithoutContactInput
  }

  export type ContactUncheckedCreateWithoutSaleOrdersInput = {
    id?: number
    name: string
    email?: string | null
    phone?: string | null
    type?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    purchaseOrders?: PurchaseOrderUncheckedCreateNestedManyWithoutContactInput
  }

  export type ContactCreateOrConnectWithoutSaleOrdersInput = {
    where: ContactWhereUniqueInput
    create: XOR<ContactCreateWithoutSaleOrdersInput, ContactUncheckedCreateWithoutSaleOrdersInput>
  }

  export type UserCreateWithoutAssignedSaleOrdersInput = {
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedPurchaseOrders?: PurchaseOrderCreateNestedManyWithoutAssignedUserInput
    assignedManufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutAssignedUserInput
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAssignedSaleOrdersInput = {
    id?: number
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedPurchaseOrders?: PurchaseOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    assignedManufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAssignedSaleOrdersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAssignedSaleOrdersInput, UserUncheckedCreateWithoutAssignedSaleOrdersInput>
  }

  export type SaleOrderLineCreateWithoutSaleOrderInput = {
    quantity?: number
    deliveredQty?: number
    unitPrice?: number
    product: ProductCreateNestedOneWithoutSaleOrderLinesInput
  }

  export type SaleOrderLineUncheckedCreateWithoutSaleOrderInput = {
    id?: number
    productId: number
    quantity?: number
    deliveredQty?: number
    unitPrice?: number
  }

  export type SaleOrderLineCreateOrConnectWithoutSaleOrderInput = {
    where: SaleOrderLineWhereUniqueInput
    create: XOR<SaleOrderLineCreateWithoutSaleOrderInput, SaleOrderLineUncheckedCreateWithoutSaleOrderInput>
  }

  export type SaleOrderLineCreateManySaleOrderInputEnvelope = {
    data: SaleOrderLineCreateManySaleOrderInput | SaleOrderLineCreateManySaleOrderInput[]
    skipDuplicates?: boolean
  }

  export type ContactUpsertWithoutSaleOrdersInput = {
    update: XOR<ContactUpdateWithoutSaleOrdersInput, ContactUncheckedUpdateWithoutSaleOrdersInput>
    create: XOR<ContactCreateWithoutSaleOrdersInput, ContactUncheckedCreateWithoutSaleOrdersInput>
    where?: ContactWhereInput
  }

  export type ContactUpdateToOneWithWhereWithoutSaleOrdersInput = {
    where?: ContactWhereInput
    data: XOR<ContactUpdateWithoutSaleOrdersInput, ContactUncheckedUpdateWithoutSaleOrdersInput>
  }

  export type ContactUpdateWithoutSaleOrdersInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    purchaseOrders?: PurchaseOrderUpdateManyWithoutContactNestedInput
  }

  export type ContactUncheckedUpdateWithoutSaleOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    purchaseOrders?: PurchaseOrderUncheckedUpdateManyWithoutContactNestedInput
  }

  export type UserUpsertWithoutAssignedSaleOrdersInput = {
    update: XOR<UserUpdateWithoutAssignedSaleOrdersInput, UserUncheckedUpdateWithoutAssignedSaleOrdersInput>
    create: XOR<UserCreateWithoutAssignedSaleOrdersInput, UserUncheckedCreateWithoutAssignedSaleOrdersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAssignedSaleOrdersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAssignedSaleOrdersInput, UserUncheckedUpdateWithoutAssignedSaleOrdersInput>
  }

  export type UserUpdateWithoutAssignedSaleOrdersInput = {
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedPurchaseOrders?: PurchaseOrderUpdateManyWithoutAssignedUserNestedInput
    assignedManufacturingOrders?: ManufacturingOrderUpdateManyWithoutAssignedUserNestedInput
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAssignedSaleOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedPurchaseOrders?: PurchaseOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    assignedManufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type SaleOrderLineUpsertWithWhereUniqueWithoutSaleOrderInput = {
    where: SaleOrderLineWhereUniqueInput
    update: XOR<SaleOrderLineUpdateWithoutSaleOrderInput, SaleOrderLineUncheckedUpdateWithoutSaleOrderInput>
    create: XOR<SaleOrderLineCreateWithoutSaleOrderInput, SaleOrderLineUncheckedCreateWithoutSaleOrderInput>
  }

  export type SaleOrderLineUpdateWithWhereUniqueWithoutSaleOrderInput = {
    where: SaleOrderLineWhereUniqueInput
    data: XOR<SaleOrderLineUpdateWithoutSaleOrderInput, SaleOrderLineUncheckedUpdateWithoutSaleOrderInput>
  }

  export type SaleOrderLineUpdateManyWithWhereWithoutSaleOrderInput = {
    where: SaleOrderLineScalarWhereInput
    data: XOR<SaleOrderLineUpdateManyMutationInput, SaleOrderLineUncheckedUpdateManyWithoutSaleOrderInput>
  }

  export type SaleOrderCreateWithoutLinesInput = {
    reference: string
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    contact: ContactCreateNestedOneWithoutSaleOrdersInput
    assignedUser: UserCreateNestedOneWithoutAssignedSaleOrdersInput
  }

  export type SaleOrderUncheckedCreateWithoutLinesInput = {
    id?: number
    reference: string
    contactId: number
    assignedUserId: number
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SaleOrderCreateOrConnectWithoutLinesInput = {
    where: SaleOrderWhereUniqueInput
    create: XOR<SaleOrderCreateWithoutLinesInput, SaleOrderUncheckedCreateWithoutLinesInput>
  }

  export type ProductCreateWithoutSaleOrderLinesInput = {
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    purchaseOrderLines?: PurchaseOrderLineCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialCreateNestedManyWithoutProductInput
    bomLines?: BOMLineCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutSaleOrderLinesInput = {
    id?: number
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    purchaseOrderLines?: PurchaseOrderLineUncheckedCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialUncheckedCreateNestedManyWithoutProductInput
    bomLines?: BOMLineUncheckedCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutSaleOrderLinesInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutSaleOrderLinesInput, ProductUncheckedCreateWithoutSaleOrderLinesInput>
  }

  export type SaleOrderUpsertWithoutLinesInput = {
    update: XOR<SaleOrderUpdateWithoutLinesInput, SaleOrderUncheckedUpdateWithoutLinesInput>
    create: XOR<SaleOrderCreateWithoutLinesInput, SaleOrderUncheckedCreateWithoutLinesInput>
    where?: SaleOrderWhereInput
  }

  export type SaleOrderUpdateToOneWithWhereWithoutLinesInput = {
    where?: SaleOrderWhereInput
    data: XOR<SaleOrderUpdateWithoutLinesInput, SaleOrderUncheckedUpdateWithoutLinesInput>
  }

  export type SaleOrderUpdateWithoutLinesInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contact?: ContactUpdateOneRequiredWithoutSaleOrdersNestedInput
    assignedUser?: UserUpdateOneRequiredWithoutAssignedSaleOrdersNestedInput
  }

  export type SaleOrderUncheckedUpdateWithoutLinesInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUpsertWithoutSaleOrderLinesInput = {
    update: XOR<ProductUpdateWithoutSaleOrderLinesInput, ProductUncheckedUpdateWithoutSaleOrderLinesInput>
    create: XOR<ProductCreateWithoutSaleOrderLinesInput, ProductUncheckedCreateWithoutSaleOrderLinesInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutSaleOrderLinesInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutSaleOrderLinesInput, ProductUncheckedUpdateWithoutSaleOrderLinesInput>
  }

  export type ProductUpdateWithoutSaleOrderLinesInput = {
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    purchaseOrderLines?: PurchaseOrderLineUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutSaleOrderLinesInput = {
    id?: IntFieldUpdateOperationsInput | number
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    purchaseOrderLines?: PurchaseOrderLineUncheckedUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUncheckedUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUncheckedUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ContactCreateWithoutPurchaseOrdersInput = {
    name: string
    email?: string | null
    phone?: string | null
    type?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrders?: SaleOrderCreateNestedManyWithoutContactInput
  }

  export type ContactUncheckedCreateWithoutPurchaseOrdersInput = {
    id?: number
    name: string
    email?: string | null
    phone?: string | null
    type?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrders?: SaleOrderUncheckedCreateNestedManyWithoutContactInput
  }

  export type ContactCreateOrConnectWithoutPurchaseOrdersInput = {
    where: ContactWhereUniqueInput
    create: XOR<ContactCreateWithoutPurchaseOrdersInput, ContactUncheckedCreateWithoutPurchaseOrdersInput>
  }

  export type UserCreateWithoutAssignedPurchaseOrdersInput = {
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedSaleOrders?: SaleOrderCreateNestedManyWithoutAssignedUserInput
    assignedManufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutAssignedUserInput
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAssignedPurchaseOrdersInput = {
    id?: number
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedSaleOrders?: SaleOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    assignedManufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAssignedPurchaseOrdersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAssignedPurchaseOrdersInput, UserUncheckedCreateWithoutAssignedPurchaseOrdersInput>
  }

  export type PurchaseOrderLineCreateWithoutPurchaseOrderInput = {
    quantity?: number
    receivedQty?: number
    unitPrice?: number
    product: ProductCreateNestedOneWithoutPurchaseOrderLinesInput
  }

  export type PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput = {
    id?: number
    productId: number
    quantity?: number
    receivedQty?: number
    unitPrice?: number
  }

  export type PurchaseOrderLineCreateOrConnectWithoutPurchaseOrderInput = {
    where: PurchaseOrderLineWhereUniqueInput
    create: XOR<PurchaseOrderLineCreateWithoutPurchaseOrderInput, PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput>
  }

  export type PurchaseOrderLineCreateManyPurchaseOrderInputEnvelope = {
    data: PurchaseOrderLineCreateManyPurchaseOrderInput | PurchaseOrderLineCreateManyPurchaseOrderInput[]
    skipDuplicates?: boolean
  }

  export type ContactUpsertWithoutPurchaseOrdersInput = {
    update: XOR<ContactUpdateWithoutPurchaseOrdersInput, ContactUncheckedUpdateWithoutPurchaseOrdersInput>
    create: XOR<ContactCreateWithoutPurchaseOrdersInput, ContactUncheckedCreateWithoutPurchaseOrdersInput>
    where?: ContactWhereInput
  }

  export type ContactUpdateToOneWithWhereWithoutPurchaseOrdersInput = {
    where?: ContactWhereInput
    data: XOR<ContactUpdateWithoutPurchaseOrdersInput, ContactUncheckedUpdateWithoutPurchaseOrdersInput>
  }

  export type ContactUpdateWithoutPurchaseOrdersInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrders?: SaleOrderUpdateManyWithoutContactNestedInput
  }

  export type ContactUncheckedUpdateWithoutPurchaseOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrders?: SaleOrderUncheckedUpdateManyWithoutContactNestedInput
  }

  export type UserUpsertWithoutAssignedPurchaseOrdersInput = {
    update: XOR<UserUpdateWithoutAssignedPurchaseOrdersInput, UserUncheckedUpdateWithoutAssignedPurchaseOrdersInput>
    create: XOR<UserCreateWithoutAssignedPurchaseOrdersInput, UserUncheckedCreateWithoutAssignedPurchaseOrdersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAssignedPurchaseOrdersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAssignedPurchaseOrdersInput, UserUncheckedUpdateWithoutAssignedPurchaseOrdersInput>
  }

  export type UserUpdateWithoutAssignedPurchaseOrdersInput = {
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedSaleOrders?: SaleOrderUpdateManyWithoutAssignedUserNestedInput
    assignedManufacturingOrders?: ManufacturingOrderUpdateManyWithoutAssignedUserNestedInput
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAssignedPurchaseOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedSaleOrders?: SaleOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    assignedManufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type PurchaseOrderLineUpsertWithWhereUniqueWithoutPurchaseOrderInput = {
    where: PurchaseOrderLineWhereUniqueInput
    update: XOR<PurchaseOrderLineUpdateWithoutPurchaseOrderInput, PurchaseOrderLineUncheckedUpdateWithoutPurchaseOrderInput>
    create: XOR<PurchaseOrderLineCreateWithoutPurchaseOrderInput, PurchaseOrderLineUncheckedCreateWithoutPurchaseOrderInput>
  }

  export type PurchaseOrderLineUpdateWithWhereUniqueWithoutPurchaseOrderInput = {
    where: PurchaseOrderLineWhereUniqueInput
    data: XOR<PurchaseOrderLineUpdateWithoutPurchaseOrderInput, PurchaseOrderLineUncheckedUpdateWithoutPurchaseOrderInput>
  }

  export type PurchaseOrderLineUpdateManyWithWhereWithoutPurchaseOrderInput = {
    where: PurchaseOrderLineScalarWhereInput
    data: XOR<PurchaseOrderLineUpdateManyMutationInput, PurchaseOrderLineUncheckedUpdateManyWithoutPurchaseOrderInput>
  }

  export type PurchaseOrderCreateWithoutLinesInput = {
    reference: string
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    contact: ContactCreateNestedOneWithoutPurchaseOrdersInput
    assignedUser: UserCreateNestedOneWithoutAssignedPurchaseOrdersInput
  }

  export type PurchaseOrderUncheckedCreateWithoutLinesInput = {
    id?: number
    reference: string
    contactId: number
    assignedUserId: number
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PurchaseOrderCreateOrConnectWithoutLinesInput = {
    where: PurchaseOrderWhereUniqueInput
    create: XOR<PurchaseOrderCreateWithoutLinesInput, PurchaseOrderUncheckedCreateWithoutLinesInput>
  }

  export type ProductCreateWithoutPurchaseOrderLinesInput = {
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialCreateNestedManyWithoutProductInput
    bomLines?: BOMLineCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutPurchaseOrderLinesInput = {
    id?: number
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineUncheckedCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialUncheckedCreateNestedManyWithoutProductInput
    bomLines?: BOMLineUncheckedCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutPurchaseOrderLinesInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutPurchaseOrderLinesInput, ProductUncheckedCreateWithoutPurchaseOrderLinesInput>
  }

  export type PurchaseOrderUpsertWithoutLinesInput = {
    update: XOR<PurchaseOrderUpdateWithoutLinesInput, PurchaseOrderUncheckedUpdateWithoutLinesInput>
    create: XOR<PurchaseOrderCreateWithoutLinesInput, PurchaseOrderUncheckedCreateWithoutLinesInput>
    where?: PurchaseOrderWhereInput
  }

  export type PurchaseOrderUpdateToOneWithWhereWithoutLinesInput = {
    where?: PurchaseOrderWhereInput
    data: XOR<PurchaseOrderUpdateWithoutLinesInput, PurchaseOrderUncheckedUpdateWithoutLinesInput>
  }

  export type PurchaseOrderUpdateWithoutLinesInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contact?: ContactUpdateOneRequiredWithoutPurchaseOrdersNestedInput
    assignedUser?: UserUpdateOneRequiredWithoutAssignedPurchaseOrdersNestedInput
  }

  export type PurchaseOrderUncheckedUpdateWithoutLinesInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUpsertWithoutPurchaseOrderLinesInput = {
    update: XOR<ProductUpdateWithoutPurchaseOrderLinesInput, ProductUncheckedUpdateWithoutPurchaseOrderLinesInput>
    create: XOR<ProductCreateWithoutPurchaseOrderLinesInput, ProductUncheckedCreateWithoutPurchaseOrderLinesInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutPurchaseOrderLinesInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutPurchaseOrderLinesInput, ProductUncheckedUpdateWithoutPurchaseOrderLinesInput>
  }

  export type ProductUpdateWithoutPurchaseOrderLinesInput = {
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutPurchaseOrderLinesInput = {
    id?: IntFieldUpdateOperationsInput | number
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUncheckedUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUncheckedUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUncheckedUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateWithoutBomsInput = {
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineCreateNestedManyWithoutProductInput
    purchaseOrderLines?: PurchaseOrderLineCreateNestedManyWithoutProductInput
    bomLines?: BOMLineCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutBomsInput = {
    id?: number
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineUncheckedCreateNestedManyWithoutProductInput
    purchaseOrderLines?: PurchaseOrderLineUncheckedCreateNestedManyWithoutProductInput
    bomLines?: BOMLineUncheckedCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutBomsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutBomsInput, ProductUncheckedCreateWithoutBomsInput>
  }

  export type BOMLineCreateWithoutBomInput = {
    quantity?: number
    product: ProductCreateNestedOneWithoutBomLinesInput
  }

  export type BOMLineUncheckedCreateWithoutBomInput = {
    id?: number
    productId: number
    quantity?: number
  }

  export type BOMLineCreateOrConnectWithoutBomInput = {
    where: BOMLineWhereUniqueInput
    create: XOR<BOMLineCreateWithoutBomInput, BOMLineUncheckedCreateWithoutBomInput>
  }

  export type BOMLineCreateManyBomInputEnvelope = {
    data: BOMLineCreateManyBomInput | BOMLineCreateManyBomInput[]
    skipDuplicates?: boolean
  }

  export type ManufacturingOrderCreateWithoutBomInput = {
    reference: string
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutManufacturingOrdersInput
    assignedUser: UserCreateNestedOneWithoutAssignedManufacturingOrdersInput
  }

  export type ManufacturingOrderUncheckedCreateWithoutBomInput = {
    id?: number
    reference: string
    productId: number
    assignedUserId: number
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ManufacturingOrderCreateOrConnectWithoutBomInput = {
    where: ManufacturingOrderWhereUniqueInput
    create: XOR<ManufacturingOrderCreateWithoutBomInput, ManufacturingOrderUncheckedCreateWithoutBomInput>
  }

  export type ManufacturingOrderCreateManyBomInputEnvelope = {
    data: ManufacturingOrderCreateManyBomInput | ManufacturingOrderCreateManyBomInput[]
    skipDuplicates?: boolean
  }

  export type ProductUpsertWithoutBomsInput = {
    update: XOR<ProductUpdateWithoutBomsInput, ProductUncheckedUpdateWithoutBomsInput>
    create: XOR<ProductCreateWithoutBomsInput, ProductUncheckedCreateWithoutBomsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutBomsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutBomsInput, ProductUncheckedUpdateWithoutBomsInput>
  }

  export type ProductUpdateWithoutBomsInput = {
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUpdateManyWithoutProductNestedInput
    purchaseOrderLines?: PurchaseOrderLineUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutBomsInput = {
    id?: IntFieldUpdateOperationsInput | number
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUncheckedUpdateManyWithoutProductNestedInput
    purchaseOrderLines?: PurchaseOrderLineUncheckedUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUncheckedUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutProductNestedInput
  }

  export type BOMLineUpsertWithWhereUniqueWithoutBomInput = {
    where: BOMLineWhereUniqueInput
    update: XOR<BOMLineUpdateWithoutBomInput, BOMLineUncheckedUpdateWithoutBomInput>
    create: XOR<BOMLineCreateWithoutBomInput, BOMLineUncheckedCreateWithoutBomInput>
  }

  export type BOMLineUpdateWithWhereUniqueWithoutBomInput = {
    where: BOMLineWhereUniqueInput
    data: XOR<BOMLineUpdateWithoutBomInput, BOMLineUncheckedUpdateWithoutBomInput>
  }

  export type BOMLineUpdateManyWithWhereWithoutBomInput = {
    where: BOMLineScalarWhereInput
    data: XOR<BOMLineUpdateManyMutationInput, BOMLineUncheckedUpdateManyWithoutBomInput>
  }

  export type ManufacturingOrderUpsertWithWhereUniqueWithoutBomInput = {
    where: ManufacturingOrderWhereUniqueInput
    update: XOR<ManufacturingOrderUpdateWithoutBomInput, ManufacturingOrderUncheckedUpdateWithoutBomInput>
    create: XOR<ManufacturingOrderCreateWithoutBomInput, ManufacturingOrderUncheckedCreateWithoutBomInput>
  }

  export type ManufacturingOrderUpdateWithWhereUniqueWithoutBomInput = {
    where: ManufacturingOrderWhereUniqueInput
    data: XOR<ManufacturingOrderUpdateWithoutBomInput, ManufacturingOrderUncheckedUpdateWithoutBomInput>
  }

  export type ManufacturingOrderUpdateManyWithWhereWithoutBomInput = {
    where: ManufacturingOrderScalarWhereInput
    data: XOR<ManufacturingOrderUpdateManyMutationInput, ManufacturingOrderUncheckedUpdateManyWithoutBomInput>
  }

  export type BillOfMaterialCreateWithoutLinesInput = {
    name: string
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutBomsInput
    manufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutBomInput
  }

  export type BillOfMaterialUncheckedCreateWithoutLinesInput = {
    id?: number
    name: string
    productId: number
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    manufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutBomInput
  }

  export type BillOfMaterialCreateOrConnectWithoutLinesInput = {
    where: BillOfMaterialWhereUniqueInput
    create: XOR<BillOfMaterialCreateWithoutLinesInput, BillOfMaterialUncheckedCreateWithoutLinesInput>
  }

  export type ProductCreateWithoutBomLinesInput = {
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineCreateNestedManyWithoutProductInput
    purchaseOrderLines?: PurchaseOrderLineCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutBomLinesInput = {
    id?: number
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineUncheckedCreateNestedManyWithoutProductInput
    purchaseOrderLines?: PurchaseOrderLineUncheckedCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialUncheckedCreateNestedManyWithoutProductInput
    manufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutBomLinesInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutBomLinesInput, ProductUncheckedCreateWithoutBomLinesInput>
  }

  export type BillOfMaterialUpsertWithoutLinesInput = {
    update: XOR<BillOfMaterialUpdateWithoutLinesInput, BillOfMaterialUncheckedUpdateWithoutLinesInput>
    create: XOR<BillOfMaterialCreateWithoutLinesInput, BillOfMaterialUncheckedCreateWithoutLinesInput>
    where?: BillOfMaterialWhereInput
  }

  export type BillOfMaterialUpdateToOneWithWhereWithoutLinesInput = {
    where?: BillOfMaterialWhereInput
    data: XOR<BillOfMaterialUpdateWithoutLinesInput, BillOfMaterialUncheckedUpdateWithoutLinesInput>
  }

  export type BillOfMaterialUpdateWithoutLinesInput = {
    name?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutBomsNestedInput
    manufacturingOrders?: ManufacturingOrderUpdateManyWithoutBomNestedInput
  }

  export type BillOfMaterialUncheckedUpdateWithoutLinesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    manufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutBomNestedInput
  }

  export type ProductUpsertWithoutBomLinesInput = {
    update: XOR<ProductUpdateWithoutBomLinesInput, ProductUncheckedUpdateWithoutBomLinesInput>
    create: XOR<ProductCreateWithoutBomLinesInput, ProductUncheckedCreateWithoutBomLinesInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutBomLinesInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutBomLinesInput, ProductUncheckedUpdateWithoutBomLinesInput>
  }

  export type ProductUpdateWithoutBomLinesInput = {
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUpdateManyWithoutProductNestedInput
    purchaseOrderLines?: PurchaseOrderLineUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutBomLinesInput = {
    id?: IntFieldUpdateOperationsInput | number
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUncheckedUpdateManyWithoutProductNestedInput
    purchaseOrderLines?: PurchaseOrderLineUncheckedUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUncheckedUpdateManyWithoutProductNestedInput
    manufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateWithoutManufacturingOrdersInput = {
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineCreateNestedManyWithoutProductInput
    purchaseOrderLines?: PurchaseOrderLineCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialCreateNestedManyWithoutProductInput
    bomLines?: BOMLineCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutManufacturingOrdersInput = {
    id?: number
    sku: string
    name: string
    description?: string | null
    price?: number
    procurementType?: $Enums.ProcurementType
    onHandQty?: number
    reservedQty?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    saleOrderLines?: SaleOrderLineUncheckedCreateNestedManyWithoutProductInput
    purchaseOrderLines?: PurchaseOrderLineUncheckedCreateNestedManyWithoutProductInput
    boms?: BillOfMaterialUncheckedCreateNestedManyWithoutProductInput
    bomLines?: BOMLineUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutManufacturingOrdersInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutManufacturingOrdersInput, ProductUncheckedCreateWithoutManufacturingOrdersInput>
  }

  export type BillOfMaterialCreateWithoutManufacturingOrdersInput = {
    name: string
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    product: ProductCreateNestedOneWithoutBomsInput
    lines?: BOMLineCreateNestedManyWithoutBomInput
  }

  export type BillOfMaterialUncheckedCreateWithoutManufacturingOrdersInput = {
    id?: number
    name: string
    productId: number
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    lines?: BOMLineUncheckedCreateNestedManyWithoutBomInput
  }

  export type BillOfMaterialCreateOrConnectWithoutManufacturingOrdersInput = {
    where: BillOfMaterialWhereUniqueInput
    create: XOR<BillOfMaterialCreateWithoutManufacturingOrdersInput, BillOfMaterialUncheckedCreateWithoutManufacturingOrdersInput>
  }

  export type UserCreateWithoutAssignedManufacturingOrdersInput = {
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedSaleOrders?: SaleOrderCreateNestedManyWithoutAssignedUserInput
    assignedPurchaseOrders?: PurchaseOrderCreateNestedManyWithoutAssignedUserInput
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAssignedManufacturingOrdersInput = {
    id?: number
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedSaleOrders?: SaleOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    assignedPurchaseOrders?: PurchaseOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAssignedManufacturingOrdersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAssignedManufacturingOrdersInput, UserUncheckedCreateWithoutAssignedManufacturingOrdersInput>
  }

  export type ProductUpsertWithoutManufacturingOrdersInput = {
    update: XOR<ProductUpdateWithoutManufacturingOrdersInput, ProductUncheckedUpdateWithoutManufacturingOrdersInput>
    create: XOR<ProductCreateWithoutManufacturingOrdersInput, ProductUncheckedCreateWithoutManufacturingOrdersInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutManufacturingOrdersInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutManufacturingOrdersInput, ProductUncheckedUpdateWithoutManufacturingOrdersInput>
  }

  export type ProductUpdateWithoutManufacturingOrdersInput = {
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUpdateManyWithoutProductNestedInput
    purchaseOrderLines?: PurchaseOrderLineUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutManufacturingOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    sku?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    procurementType?: EnumProcurementTypeFieldUpdateOperationsInput | $Enums.ProcurementType
    onHandQty?: IntFieldUpdateOperationsInput | number
    reservedQty?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleOrderLines?: SaleOrderLineUncheckedUpdateManyWithoutProductNestedInput
    purchaseOrderLines?: PurchaseOrderLineUncheckedUpdateManyWithoutProductNestedInput
    boms?: BillOfMaterialUncheckedUpdateManyWithoutProductNestedInput
    bomLines?: BOMLineUncheckedUpdateManyWithoutProductNestedInput
  }

  export type BillOfMaterialUpsertWithoutManufacturingOrdersInput = {
    update: XOR<BillOfMaterialUpdateWithoutManufacturingOrdersInput, BillOfMaterialUncheckedUpdateWithoutManufacturingOrdersInput>
    create: XOR<BillOfMaterialCreateWithoutManufacturingOrdersInput, BillOfMaterialUncheckedCreateWithoutManufacturingOrdersInput>
    where?: BillOfMaterialWhereInput
  }

  export type BillOfMaterialUpdateToOneWithWhereWithoutManufacturingOrdersInput = {
    where?: BillOfMaterialWhereInput
    data: XOR<BillOfMaterialUpdateWithoutManufacturingOrdersInput, BillOfMaterialUncheckedUpdateWithoutManufacturingOrdersInput>
  }

  export type BillOfMaterialUpdateWithoutManufacturingOrdersInput = {
    name?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutBomsNestedInput
    lines?: BOMLineUpdateManyWithoutBomNestedInput
  }

  export type BillOfMaterialUncheckedUpdateWithoutManufacturingOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: BOMLineUncheckedUpdateManyWithoutBomNestedInput
  }

  export type UserUpsertWithoutAssignedManufacturingOrdersInput = {
    update: XOR<UserUpdateWithoutAssignedManufacturingOrdersInput, UserUncheckedUpdateWithoutAssignedManufacturingOrdersInput>
    create: XOR<UserCreateWithoutAssignedManufacturingOrdersInput, UserUncheckedCreateWithoutAssignedManufacturingOrdersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAssignedManufacturingOrdersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAssignedManufacturingOrdersInput, UserUncheckedUpdateWithoutAssignedManufacturingOrdersInput>
  }

  export type UserUpdateWithoutAssignedManufacturingOrdersInput = {
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedSaleOrders?: SaleOrderUpdateManyWithoutAssignedUserNestedInput
    assignedPurchaseOrders?: PurchaseOrderUpdateManyWithoutAssignedUserNestedInput
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAssignedManufacturingOrdersInput = {
    id?: IntFieldUpdateOperationsInput | number
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedSaleOrders?: SaleOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    assignedPurchaseOrders?: PurchaseOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutAuditLogsInput = {
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedSaleOrders?: SaleOrderCreateNestedManyWithoutAssignedUserInput
    assignedPurchaseOrders?: PurchaseOrderCreateNestedManyWithoutAssignedUserInput
    assignedManufacturingOrders?: ManufacturingOrderCreateNestedManyWithoutAssignedUserInput
  }

  export type UserUncheckedCreateWithoutAuditLogsInput = {
    id?: number
    loginId: string
    email: string
    password: string
    name: string
    role?: $Enums.Role
    otpCode?: string | null
    otpExpires?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    assignedSaleOrders?: SaleOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    assignedPurchaseOrders?: PurchaseOrderUncheckedCreateNestedManyWithoutAssignedUserInput
    assignedManufacturingOrders?: ManufacturingOrderUncheckedCreateNestedManyWithoutAssignedUserInput
  }

  export type UserCreateOrConnectWithoutAuditLogsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
  }

  export type UserUpsertWithoutAuditLogsInput = {
    update: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
  }

  export type UserUpdateWithoutAuditLogsInput = {
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedSaleOrders?: SaleOrderUpdateManyWithoutAssignedUserNestedInput
    assignedPurchaseOrders?: PurchaseOrderUpdateManyWithoutAssignedUserNestedInput
    assignedManufacturingOrders?: ManufacturingOrderUpdateManyWithoutAssignedUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAuditLogsInput = {
    id?: IntFieldUpdateOperationsInput | number
    loginId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    otpExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedSaleOrders?: SaleOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    assignedPurchaseOrders?: PurchaseOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
    assignedManufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutAssignedUserNestedInput
  }

  export type SaleOrderCreateManyAssignedUserInput = {
    id?: number
    reference: string
    contactId: number
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PurchaseOrderCreateManyAssignedUserInput = {
    id?: number
    reference: string
    contactId: number
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ManufacturingOrderCreateManyAssignedUserInput = {
    id?: number
    reference: string
    productId: number
    bomId?: number | null
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AuditLogCreateManyUserInput = {
    id?: number
    action: string
    module: string
    reference?: string | null
    details?: string | null
    createdAt?: Date | string
  }

  export type SaleOrderUpdateWithoutAssignedUserInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contact?: ContactUpdateOneRequiredWithoutSaleOrdersNestedInput
    lines?: SaleOrderLineUpdateManyWithoutSaleOrderNestedInput
  }

  export type SaleOrderUncheckedUpdateWithoutAssignedUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: SaleOrderLineUncheckedUpdateManyWithoutSaleOrderNestedInput
  }

  export type SaleOrderUncheckedUpdateManyWithoutAssignedUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PurchaseOrderUpdateWithoutAssignedUserInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contact?: ContactUpdateOneRequiredWithoutPurchaseOrdersNestedInput
    lines?: PurchaseOrderLineUpdateManyWithoutPurchaseOrderNestedInput
  }

  export type PurchaseOrderUncheckedUpdateWithoutAssignedUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: PurchaseOrderLineUncheckedUpdateManyWithoutPurchaseOrderNestedInput
  }

  export type PurchaseOrderUncheckedUpdateManyWithoutAssignedUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    contactId?: IntFieldUpdateOperationsInput | number
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ManufacturingOrderUpdateWithoutAssignedUserInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutManufacturingOrdersNestedInput
    bom?: BillOfMaterialUpdateOneWithoutManufacturingOrdersNestedInput
  }

  export type ManufacturingOrderUncheckedUpdateWithoutAssignedUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    bomId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ManufacturingOrderUncheckedUpdateManyWithoutAssignedUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    bomId?: NullableIntFieldUpdateOperationsInput | number | null
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUpdateWithoutUserInput = {
    action?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SaleOrderLineCreateManyProductInput = {
    id?: number
    saleOrderId: number
    quantity?: number
    deliveredQty?: number
    unitPrice?: number
  }

  export type PurchaseOrderLineCreateManyProductInput = {
    id?: number
    purchaseOrderId: number
    quantity?: number
    receivedQty?: number
    unitPrice?: number
  }

  export type BillOfMaterialCreateManyProductInput = {
    id?: number
    name: string
    quantity?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BOMLineCreateManyProductInput = {
    id?: number
    bomId: number
    quantity?: number
  }

  export type ManufacturingOrderCreateManyProductInput = {
    id?: number
    reference: string
    bomId?: number | null
    assignedUserId: number
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SaleOrderLineUpdateWithoutProductInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
    saleOrder?: SaleOrderUpdateOneRequiredWithoutLinesNestedInput
  }

  export type SaleOrderLineUncheckedUpdateWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    saleOrderId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type SaleOrderLineUncheckedUpdateManyWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    saleOrderId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type PurchaseOrderLineUpdateWithoutProductInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
    purchaseOrder?: PurchaseOrderUpdateOneRequiredWithoutLinesNestedInput
  }

  export type PurchaseOrderLineUncheckedUpdateWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    purchaseOrderId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type PurchaseOrderLineUncheckedUpdateManyWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    purchaseOrderId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type BillOfMaterialUpdateWithoutProductInput = {
    name?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: BOMLineUpdateManyWithoutBomNestedInput
    manufacturingOrders?: ManufacturingOrderUpdateManyWithoutBomNestedInput
  }

  export type BillOfMaterialUncheckedUpdateWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: BOMLineUncheckedUpdateManyWithoutBomNestedInput
    manufacturingOrders?: ManufacturingOrderUncheckedUpdateManyWithoutBomNestedInput
  }

  export type BillOfMaterialUncheckedUpdateManyWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BOMLineUpdateWithoutProductInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    bom?: BillOfMaterialUpdateOneRequiredWithoutLinesNestedInput
  }

  export type BOMLineUncheckedUpdateWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    bomId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
  }

  export type BOMLineUncheckedUpdateManyWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    bomId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
  }

  export type ManufacturingOrderUpdateWithoutProductInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bom?: BillOfMaterialUpdateOneWithoutManufacturingOrdersNestedInput
    assignedUser?: UserUpdateOneRequiredWithoutAssignedManufacturingOrdersNestedInput
  }

  export type ManufacturingOrderUncheckedUpdateWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    bomId?: NullableIntFieldUpdateOperationsInput | number | null
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ManufacturingOrderUncheckedUpdateManyWithoutProductInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    bomId?: NullableIntFieldUpdateOperationsInput | number | null
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SaleOrderCreateManyContactInput = {
    id?: number
    reference: string
    assignedUserId: number
    status?: $Enums.SaleOrderStatus
    orderDate?: Date | string
    deliveryDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PurchaseOrderCreateManyContactInput = {
    id?: number
    reference: string
    assignedUserId: number
    status?: $Enums.PurchaseOrderStatus
    orderDate?: Date | string
    receiveDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SaleOrderUpdateWithoutContactInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedUser?: UserUpdateOneRequiredWithoutAssignedSaleOrdersNestedInput
    lines?: SaleOrderLineUpdateManyWithoutSaleOrderNestedInput
  }

  export type SaleOrderUncheckedUpdateWithoutContactInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: SaleOrderLineUncheckedUpdateManyWithoutSaleOrderNestedInput
  }

  export type SaleOrderUncheckedUpdateManyWithoutContactInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumSaleOrderStatusFieldUpdateOperationsInput | $Enums.SaleOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deliveryDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PurchaseOrderUpdateWithoutContactInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    assignedUser?: UserUpdateOneRequiredWithoutAssignedPurchaseOrdersNestedInput
    lines?: PurchaseOrderLineUpdateManyWithoutPurchaseOrderNestedInput
  }

  export type PurchaseOrderUncheckedUpdateWithoutContactInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lines?: PurchaseOrderLineUncheckedUpdateManyWithoutPurchaseOrderNestedInput
  }

  export type PurchaseOrderUncheckedUpdateManyWithoutContactInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumPurchaseOrderStatusFieldUpdateOperationsInput | $Enums.PurchaseOrderStatus
    orderDate?: DateTimeFieldUpdateOperationsInput | Date | string
    receiveDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SaleOrderLineCreateManySaleOrderInput = {
    id?: number
    productId: number
    quantity?: number
    deliveredQty?: number
    unitPrice?: number
  }

  export type SaleOrderLineUpdateWithoutSaleOrderInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutSaleOrderLinesNestedInput
  }

  export type SaleOrderLineUncheckedUpdateWithoutSaleOrderInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type SaleOrderLineUncheckedUpdateManyWithoutSaleOrderInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    deliveredQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type PurchaseOrderLineCreateManyPurchaseOrderInput = {
    id?: number
    productId: number
    quantity?: number
    receivedQty?: number
    unitPrice?: number
  }

  export type PurchaseOrderLineUpdateWithoutPurchaseOrderInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutPurchaseOrderLinesNestedInput
  }

  export type PurchaseOrderLineUncheckedUpdateWithoutPurchaseOrderInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type PurchaseOrderLineUncheckedUpdateManyWithoutPurchaseOrderInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
    receivedQty?: IntFieldUpdateOperationsInput | number
    unitPrice?: FloatFieldUpdateOperationsInput | number
  }

  export type BOMLineCreateManyBomInput = {
    id?: number
    productId: number
    quantity?: number
  }

  export type ManufacturingOrderCreateManyBomInput = {
    id?: number
    reference: string
    productId: number
    assignedUserId: number
    status?: $Enums.ManufacturingOrderStatus
    quantity?: number
    scheduledDate?: Date | string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BOMLineUpdateWithoutBomInput = {
    quantity?: IntFieldUpdateOperationsInput | number
    product?: ProductUpdateOneRequiredWithoutBomLinesNestedInput
  }

  export type BOMLineUncheckedUpdateWithoutBomInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
  }

  export type BOMLineUncheckedUpdateManyWithoutBomInput = {
    id?: IntFieldUpdateOperationsInput | number
    productId?: IntFieldUpdateOperationsInput | number
    quantity?: IntFieldUpdateOperationsInput | number
  }

  export type ManufacturingOrderUpdateWithoutBomInput = {
    reference?: StringFieldUpdateOperationsInput | string
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: ProductUpdateOneRequiredWithoutManufacturingOrdersNestedInput
    assignedUser?: UserUpdateOneRequiredWithoutAssignedManufacturingOrdersNestedInput
  }

  export type ManufacturingOrderUncheckedUpdateWithoutBomInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ManufacturingOrderUncheckedUpdateManyWithoutBomInput = {
    id?: IntFieldUpdateOperationsInput | number
    reference?: StringFieldUpdateOperationsInput | string
    productId?: IntFieldUpdateOperationsInput | number
    assignedUserId?: IntFieldUpdateOperationsInput | number
    status?: EnumManufacturingOrderStatusFieldUpdateOperationsInput | $Enums.ManufacturingOrderStatus
    quantity?: IntFieldUpdateOperationsInput | number
    scheduledDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use UserCountOutputTypeDefaultArgs instead
     */
    export type UserCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ProductCountOutputTypeDefaultArgs instead
     */
    export type ProductCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProductCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ContactCountOutputTypeDefaultArgs instead
     */
    export type ContactCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ContactCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SaleOrderCountOutputTypeDefaultArgs instead
     */
    export type SaleOrderCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SaleOrderCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PurchaseOrderCountOutputTypeDefaultArgs instead
     */
    export type PurchaseOrderCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PurchaseOrderCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use BillOfMaterialCountOutputTypeDefaultArgs instead
     */
    export type BillOfMaterialCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = BillOfMaterialCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ProductDefaultArgs instead
     */
    export type ProductArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ProductDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ContactDefaultArgs instead
     */
    export type ContactArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ContactDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SaleOrderDefaultArgs instead
     */
    export type SaleOrderArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SaleOrderDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SaleOrderLineDefaultArgs instead
     */
    export type SaleOrderLineArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SaleOrderLineDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PurchaseOrderDefaultArgs instead
     */
    export type PurchaseOrderArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PurchaseOrderDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PurchaseOrderLineDefaultArgs instead
     */
    export type PurchaseOrderLineArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PurchaseOrderLineDefaultArgs<ExtArgs>
    /**
     * @deprecated Use BillOfMaterialDefaultArgs instead
     */
    export type BillOfMaterialArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = BillOfMaterialDefaultArgs<ExtArgs>
    /**
     * @deprecated Use BOMLineDefaultArgs instead
     */
    export type BOMLineArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = BOMLineDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ManufacturingOrderDefaultArgs instead
     */
    export type ManufacturingOrderArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ManufacturingOrderDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AuditLogDefaultArgs instead
     */
    export type AuditLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AuditLogDefaultArgs<ExtArgs>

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