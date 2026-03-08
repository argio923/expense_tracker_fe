# ExpenseResourceApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**expensesGetGet**](#expensesgetget) | **GET** /expenses/get | Get Expense|
|[**expensesGetListGet**](#expensesgetlistget) | **GET** /expenses/get-list | Get Expense List|
|[**expensesNewExpensePost**](#expensesnewexpensepost) | **POST** /expenses/new-expense | Create Expense|

# **expensesGetGet**
> any expensesGetGet()


### Example

```typescript
import {
    ExpenseResourceApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ExpenseResourceApi(configuration);

let id: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.expensesGetGet(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | (optional) defaults to undefined|


### Return type

**any**

### Authorization

[SecurityScheme](../README.md#SecurityScheme)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**401** | Not Authorized |  -  |
|**403** | Not Allowed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **expensesGetListGet**
> any expensesGetListGet()


### Example

```typescript
import {
    ExpenseResourceApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ExpenseResourceApi(configuration);

let category: ExpenseCategory; // (optional) (default to undefined)
let dateFrom: string; // (optional) (default to undefined)
let dateTo: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.expensesGetListGet(
    category,
    dateFrom,
    dateTo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **category** | **ExpenseCategory** |  | (optional) defaults to undefined|
| **dateFrom** | [**string**] |  | (optional) defaults to undefined|
| **dateTo** | [**string**] |  | (optional) defaults to undefined|


### Return type

**any**

### Authorization

[SecurityScheme](../README.md#SecurityScheme)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**401** | Not Authorized |  -  |
|**403** | Not Allowed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **expensesNewExpensePost**
> any expensesNewExpensePost(registerExpenseDto)


### Example

```typescript
import {
    ExpenseResourceApi,
    Configuration,
    RegisterExpenseDto
} from './api';

const configuration = new Configuration();
const apiInstance = new ExpenseResourceApi(configuration);

let registerExpenseDto: RegisterExpenseDto; //

const { status, data } = await apiInstance.expensesNewExpensePost(
    registerExpenseDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **registerExpenseDto** | **RegisterExpenseDto**|  | |


### Return type

**any**

### Authorization

[SecurityScheme](../README.md#SecurityScheme)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**401** | Not Authorized |  -  |
|**403** | Not Allowed |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

