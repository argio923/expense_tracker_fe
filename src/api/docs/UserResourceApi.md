# UserResourceApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**usersMeGet**](#usersmeget) | **GET** /users/me | Get Me|
|[**usersPasswordUpdatePatch**](#userspasswordupdatepatch) | **PATCH** /users/password-update | Password Update|

# **usersMeGet**
> any usersMeGet()


### Example

```typescript
import {
    UserResourceApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserResourceApi(configuration);

const { status, data } = await apiInstance.usersMeGet();
```

### Parameters
This endpoint does not have any parameters.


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

# **usersPasswordUpdatePatch**
> any usersPasswordUpdatePatch(passwordUpdateDto)


### Example

```typescript
import {
    UserResourceApi,
    Configuration,
    PasswordUpdateDto
} from './api';

const configuration = new Configuration();
const apiInstance = new UserResourceApi(configuration);

let passwordUpdateDto: PasswordUpdateDto; //

const { status, data } = await apiInstance.usersPasswordUpdatePatch(
    passwordUpdateDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **passwordUpdateDto** | **PasswordUpdateDto**|  | |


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

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

