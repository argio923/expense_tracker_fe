# AuthResourceApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**authLoginPost**](#authloginpost) | **POST** /auth/login | Login|
|[**authNewUserPost**](#authnewuserpost) | **POST** /auth/new-user | User Registration|

# **authLoginPost**
> any authLoginPost(loginAndRegisterUserDto)


### Example

```typescript
import {
    AuthResourceApi,
    Configuration,
    LoginAndRegisterUserDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthResourceApi(configuration);

let loginAndRegisterUserDto: LoginAndRegisterUserDto; //

const { status, data } = await apiInstance.authLoginPost(
    loginAndRegisterUserDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **loginAndRegisterUserDto** | **LoginAndRegisterUserDto**|  | |


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authNewUserPost**
> any authNewUserPost(loginAndRegisterUserDto)


### Example

```typescript
import {
    AuthResourceApi,
    Configuration,
    LoginAndRegisterUserDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthResourceApi(configuration);

let loginAndRegisterUserDto: LoginAndRegisterUserDto; //

const { status, data } = await apiInstance.authNewUserPost(
    loginAndRegisterUserDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **loginAndRegisterUserDto** | **LoginAndRegisterUserDto**|  | |


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

