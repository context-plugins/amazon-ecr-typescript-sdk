# Reference

> Source: [AmazonEcrClient](src/client.ts)

## AmazonEcrAmazonElasticContainerRegistryEcrApi

> Source: [AmazonEcrAmazonElasticContainerRegistryEcrApi](src/resources/amazon-ecr-amazon-elastic-container-registry-ecr-api.ts)

<details>
<summary><code>batchGetImage(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information for an image. Images are specified with either an imageTag or imageDigest. When an image is pulled, the BatchGetImage API is called once to retrieve the image manifest.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcrAmazonElasticContainerRegistryEcrApi.batchGetImage({
    xAmzTarget: XAmzTarget.AmazonEc2ContainerRegistryV20150921BatchGetImage,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcrAmazonElasticContainerRegistryEcrApi
  .batchGetImage({ xAmzTarget: XAmzTarget.AmazonEc2ContainerRegistryV20150921BatchGetImage })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.batchGetImage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageError](src/resources/amazon-ecr-amazon-elastic-container-registry-ecr-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.batchGetImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRepository(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a repository. For more information, see Amazon ECR repositories in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcrAmazonElasticContainerRegistryEcrApi.createRepository({
    xAmzTarget: XAmzTargetCreateRepository.AmazonEc2ContainerRegistryV20150921CreateRepository,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcrAmazonElasticContainerRegistryEcrApi
  .createRepository({
    xAmzTarget: XAmzTargetCreateRepository.AmazonEc2ContainerRegistryV20150921CreateRepository,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateRepository](src/models/xamz-target-create-repository.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.createRepository(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryError](src/resources/amazon-ecr-amazon-elastic-container-registry-ecr-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.createRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRepository(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a repository. If the repository isn't empty, you must either delete the contents of the repository or use the force option to delete the repository and have Amazon ECR delete all of its contents on your behalf.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcrAmazonElasticContainerRegistryEcrApi.deleteRepository({
    xAmzTarget: XAmzTargetDeleteRepository.AmazonEc2ContainerRegistryV20150921DeleteRepository,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcrAmazonElasticContainerRegistryEcrApi
  .deleteRepository({
    xAmzTarget: XAmzTargetDeleteRepository.AmazonEc2ContainerRegistryV20150921DeleteRepository,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRepository](src/models/xamz-target-delete-repository.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.deleteRepository(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryError](src/resources/amazon-ecr-amazon-elastic-container-registry-ecr-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.deleteRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRepositories(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes image repositories in a registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcrAmazonElasticContainerRegistryEcrApi.describeRepositories({
    xAmzTarget: XAmzTargetDescribeRepositories.AmazonEc2ContainerRegistryV20150921DescribeRepositories,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcrAmazonElasticContainerRegistryEcrApi
  .describeRepositories({
    xAmzTarget: XAmzTargetDescribeRepositories.AmazonEc2ContainerRegistryV20150921DescribeRepositories,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRepositories](src/models/xamz-target-describe-repositories.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.describeRepositories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesError](src/resources/amazon-ecr-amazon-elastic-container-registry-ecr-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.describeRepositories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImages(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the image IDs for the specified repository. You can filter images based on whether or not they are tagged by using the tagStatus filter and specifying either TAGGED, UNTAGGED or ANY. For example, you can filter your results to return only UNTAGGED images and then pipe that result to a BatchDeleteImage operation to delete them. Or, you can filter your results to return only TAGGED images to list all of the tags in your repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcrAmazonElasticContainerRegistryEcrApi.listImages({
    xAmzTarget: XAmzTargetListImages.AmazonEc2ContainerRegistryV20150921ListImages,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcrAmazonElasticContainerRegistryEcrApi
  .listImages({ xAmzTarget: XAmzTargetListImages.AmazonEc2ContainerRegistryV20150921ListImages })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListImages](src/models/xamz-target-list-images.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.listImages(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesError](src/resources/amazon-ecr-amazon-elastic-container-registry-ecr-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.listImages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putImage(request: AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the image manifest and tags associated with an image. When an image is pushed and all new image layers have been uploaded, the PutImage API is called once to create or update the image manifest and the tags associated with the image. This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the docker CLI to pull, tag, and push images.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonEcrAmazonElasticContainerRegistryEcrApi.putImage({
    xAmzTarget: XAmzTargetPutImage.AmazonEc2ContainerRegistryV20150921PutImage,
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonEcrAmazonElasticContainerRegistryEcrApi
  .putImage({ xAmzTarget: XAmzTargetPutImage.AmazonEc2ContainerRegistryV20150921PutImage })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutImage](src/models/xamz-target-put-image.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.putImage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageError](src/resources/amazon-ecr-amazon-elastic-container-registry-ecr-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonEcrAmazonElasticContainerRegistryEcrApi.putImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LifecyclePolicy

> Source: [LifecyclePolicy](src/resources/lifecycle-policy.ts)

<details>
<summary><code>deleteLifecyclePolicy(request: LifecyclePolicy.DeleteLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LifecyclePolicy.DeleteLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the lifecycle policy associated with the specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecyclePolicy.deleteLifecyclePolicy({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi.AmazonEc2ContainerRegistryV20150921DeleteLifecyclePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicy.DeleteLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicy
  .deleteLifecyclePolicy({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi.AmazonEc2ContainerRegistryV20150921DeleteLifecyclePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi](src/models/xamz-target-amazon-elastic-container-registry-lifecycle-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicy.deleteLifecyclePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecyclePolicy.DeleteLifecyclePolicyError](src/resources/lifecycle-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicy.deleteLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecyclePolicy.DeleteLifecyclePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLifecyclePolicy(request: LifecyclePolicy.GetLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LifecyclePolicy.GetLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the lifecycle policy for the specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecyclePolicy.getLifecyclePolicy({
    xAmzTarget: XAmzTargetGetLifecyclePolicy.AmazonEc2ContainerRegistryV20150921GetLifecyclePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicy.GetLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicy
  .getLifecyclePolicy({
    xAmzTarget: XAmzTargetGetLifecyclePolicy.AmazonEc2ContainerRegistryV20150921GetLifecyclePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLifecyclePolicy](src/models/xamz-target-get-lifecycle-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicy.getLifecyclePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecyclePolicy.GetLifecyclePolicyError](src/resources/lifecycle-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicy.getLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecyclePolicy.GetLifecyclePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLifecyclePolicy(request: LifecyclePolicy.PutLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LifecyclePolicy.PutLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the lifecycle policy for the specified repository. For more information, see Lifecycle policy template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecyclePolicy.putLifecyclePolicy({
    xAmzTarget: XAmzTargetPutLifecyclePolicy.AmazonEc2ContainerRegistryV20150921PutLifecyclePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicy.PutLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicy
  .putLifecyclePolicy({
    xAmzTarget: XAmzTargetPutLifecyclePolicy.AmazonEc2ContainerRegistryV20150921PutLifecyclePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutLifecyclePolicy](src/models/xamz-target-put-lifecycle-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicy.putLifecyclePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecyclePolicy.PutLifecyclePolicyError](src/resources/lifecycle-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicy.putLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecyclePolicy.PutLifecyclePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>batchCheckLayerAvailability(request: Operations.BatchCheckLayerAvailabilityRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.BatchCheckLayerAvailabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks the availability of one or more image layers in a repository. When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped. This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the docker CLI to pull, tag, and push images.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.batchCheckLayerAvailability({
    xAmzTarget:
      XAmzTargetBatchCheckLayerAvailability.AmazonEc2ContainerRegistryV20150921BatchCheckLayerAvailability,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchCheckLayerAvailabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchCheckLayerAvailability({
    xAmzTarget:
      XAmzTargetBatchCheckLayerAvailability.AmazonEc2ContainerRegistryV20150921BatchCheckLayerAvailability,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchCheckLayerAvailability](src/models/xamz-target-batch-check-layer-availability.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchCheckLayerAvailability(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.BatchCheckLayerAvailabilityError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchCheckLayerAvailability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.BatchCheckLayerAvailabilityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteImage(request: Operations.BatchDeleteImageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.BatchDeleteImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a list of specified images within a repository. Images are specified with either an imageTag or imageDigest. You can remove a tag from an image by specifying the image's tag in your request. When you remove the last tag from an image, the image is deleted from your repository. You can completely delete an image (and all of its tags) by specifying the image's digest in your request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.batchDeleteImage({
    xAmzTarget: XAmzTargetBatchDeleteImage.AmazonEc2ContainerRegistryV20150921BatchDeleteImage,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchDeleteImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchDeleteImage({
    xAmzTarget: XAmzTargetBatchDeleteImage.AmazonEc2ContainerRegistryV20150921BatchDeleteImage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchDeleteImage](src/models/xamz-target-batch-delete-image.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchDeleteImage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.BatchDeleteImageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchDeleteImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.BatchDeleteImageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetRepositoryScanningConfiguration(request: Operations.BatchGetRepositoryScanningConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.BatchGetRepositoryScanningConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the scanning configuration for one or more repositories.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.batchGetRepositoryScanningConfiguration({
    xAmzTarget:
      XAmzTargetBatchGetRepositoryScanningConfiguration.AmazonEc2ContainerRegistryV20150921BatchGetRepositoryScanningConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetRepositoryScanningConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetRepositoryScanningConfiguration({
    xAmzTarget:
      XAmzTargetBatchGetRepositoryScanningConfiguration.AmazonEc2ContainerRegistryV20150921BatchGetRepositoryScanningConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchGetRepositoryScanningConfiguration](src/models/xamz-target-batch-get-repository-scanning-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetRepositoryScanningConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.BatchGetRepositoryScanningConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetRepositoryScanningConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.BatchGetRepositoryScanningConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>completeLayerUpload(request: Operations.CompleteLayerUploadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CompleteLayerUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Informs Amazon ECR that the image layer upload has completed for a specified registry, repository name, and upload ID. You can optionally provide a sha256 digest of the image layer for data validation purposes. When an image is pushed, the CompleteLayerUpload API is called once per each new image layer to verify that the upload has completed. This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the docker CLI to pull, tag, and push images.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.completeLayerUpload({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryOperationsApi.AmazonEc2ContainerRegistryV20150921CompleteLayerUpload,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CompleteLayerUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .completeLayerUpload({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryOperationsApi.AmazonEc2ContainerRegistryV20150921CompleteLayerUpload,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonElasticContainerRegistryOperationsApi](src/models/xamz-target-amazon-elastic-container-registry-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.completeLayerUpload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CompleteLayerUploadError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.completeLayerUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CompleteLayerUploadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeImageReplicationStatus(request: Operations.DescribeImageReplicationStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeImageReplicationStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the replication status for a specified image.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeImageReplicationStatus({
    xAmzTarget:
      XAmzTargetDescribeImageReplicationStatus.AmazonEc2ContainerRegistryV20150921DescribeImageReplicationStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeImageReplicationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeImageReplicationStatus({
    xAmzTarget:
      XAmzTargetDescribeImageReplicationStatus.AmazonEc2ContainerRegistryV20150921DescribeImageReplicationStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeImageReplicationStatus](src/models/xamz-target-describe-image-replication-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeImageReplicationStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeImageReplicationStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeImageReplicationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeImageReplicationStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeImageScanFindings(request: Operations.DescribeImageScanFindingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeImageScanFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the scan findings for the specified image.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeImageScanFindings({
    xAmzTarget:
      XAmzTargetDescribeImageScanFindings.AmazonEc2ContainerRegistryV20150921DescribeImageScanFindings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeImageScanFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeImageScanFindings({
    xAmzTarget:
      XAmzTargetDescribeImageScanFindings.AmazonEc2ContainerRegistryV20150921DescribeImageScanFindings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeImageScanFindings](src/models/xamz-target-describe-image-scan-findings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeImageScanFindings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeImageScanFindingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeImageScanFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeImageScanFindingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeImageSigningStatus(request: Operations.DescribeImageSigningStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeImageSigningStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the signing status for a specified image. If the image matched signing rules that reference different signing profiles, a status is returned for each profile. For more information, see Managed signing in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeImageSigningStatus({
    xAmzTarget:
      XAmzTargetDescribeImageSigningStatus.AmazonEc2ContainerRegistryV20150921DescribeImageSigningStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeImageSigningStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeImageSigningStatus({
    xAmzTarget:
      XAmzTargetDescribeImageSigningStatus.AmazonEc2ContainerRegistryV20150921DescribeImageSigningStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeImageSigningStatus](src/models/xamz-target-describe-image-signing-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeImageSigningStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeImageSigningStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeImageSigningStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeImageSigningStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeImageTags(request: Operations.DescribeImageTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeImageTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the image tag details for a repository in a public registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeImageTags({
    xAmzTarget: XAmzTargetDescribeImageTags.SpencerFrontendServiceDescribeImageTags,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeImageTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeImageTags({ xAmzTarget: XAmzTargetDescribeImageTags.SpencerFrontendServiceDescribeImageTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeImageTags](src/models/xamz-target-describe-image-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeImageTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeImageTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeImageTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeImageTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeImages(request: Operations.DescribeImagesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeImagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns metadata about the images in a repository. Starting with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the docker images command shows the uncompressed image size. Therefore, Docker might return a larger image than the image shown in the Amazon Web Services Management Console. The new version of Amazon ECR Basic Scanning doesn't use the ImageDetail$imageScanFindingsSummary and ImageDetail$imageScanStatus attributes from the API response to return scan results. Use the DescribeImageScanFindings API instead. For more information about Amazon Web Services native basic scanning, see Scan images for software vulnerabilities in Amazon ECR.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeImages({
    xAmzTarget: XAmzTargetDescribeImages.AmazonEc2ContainerRegistryV20150921DescribeImages,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeImagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeImages({ xAmzTarget: XAmzTargetDescribeImages.AmazonEc2ContainerRegistryV20150921DescribeImages })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeImages](src/models/xamz-target-describe-images.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeImages(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeImagesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeImages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeImagesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRegistries(request: Operations.DescribeRegistriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeRegistriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details for a public registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeRegistries({
    xAmzTarget: XAmzTargetDescribeRegistries.SpencerFrontendServiceDescribeRegistries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeRegistriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeRegistries({ xAmzTarget: XAmzTargetDescribeRegistries.SpencerFrontendServiceDescribeRegistries })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRegistries](src/models/xamz-target-describe-registries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeRegistries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeRegistriesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeRegistries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeRegistriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRegistry(request: Operations.DescribeRegistryRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeRegistryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the settings for a registry. The replication configuration for a repository can be created or updated with the PutReplicationConfiguration API action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeRegistry({
    xAmzTarget: XAmzTargetDescribeRegistry.AmazonEc2ContainerRegistryV20150921DescribeRegistry,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeRegistryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeRegistry({
    xAmzTarget: XAmzTargetDescribeRegistry.AmazonEc2ContainerRegistryV20150921DescribeRegistry,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRegistry](src/models/xamz-target-describe-registry.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeRegistry(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeRegistryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeRegistry(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeRegistryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationBackfillResults(request: Operations.DescribeReplicationBackfillResultsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeReplicationBackfillResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the status, progress, and per-image results for a replication backfill. The backfill to describe is identified by the replicationBackfillId returned by the StartReplicationBackfill operation. The per-image results are available only after the replication backfill reaches a terminal status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeReplicationBackfillResults({
    xAmzTarget:
      XAmzTargetDescribeReplicationBackfillResults.AmazonEc2ContainerRegistryV20150921DescribeReplicationBackfillResults,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeReplicationBackfillResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeReplicationBackfillResults({
    xAmzTarget:
      XAmzTargetDescribeReplicationBackfillResults.AmazonEc2ContainerRegistryV20150921DescribeReplicationBackfillResults,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationBackfillResults](src/models/xamz-target-describe-replication-backfill-results.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeReplicationBackfillResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeReplicationBackfillResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeReplicationBackfillResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeReplicationBackfillResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountSetting(request: Operations.GetAccountSettingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAccountSettingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the account setting value for the specified setting name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccountSetting({
    xAmzTarget: XAmzTargetGetAccountSetting.AmazonEc2ContainerRegistryV20150921GetAccountSetting,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAccountSettingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAccountSetting({
    xAmzTarget: XAmzTargetGetAccountSetting.AmazonEc2ContainerRegistryV20150921GetAccountSetting,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAccountSetting](src/models/xamz-target-get-account-setting.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccountSetting(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAccountSettingError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAccountSetting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAccountSettingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAuthorizationToken(request: Operations.GetAuthorizationTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAuthorizationTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an authorization token. An authorization token represents your IAM authentication credentials and can be used to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. The authorizationToken returned is a base64 encoded string that can be decoded and used in a docker login command to authenticate to a registry. The CLI offers an get-login-password command that simplifies the login process. For more information, see Registry authentication in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAuthorizationToken({
    xAmzTarget: XAmzTargetGetAuthorizationToken.AmazonEc2ContainerRegistryV20150921GetAuthorizationToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAuthorizationTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAuthorizationToken({
    xAmzTarget: XAmzTargetGetAuthorizationToken.AmazonEc2ContainerRegistryV20150921GetAuthorizationToken,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAuthorizationToken](src/models/xamz-target-get-authorization-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAuthorizationToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAuthorizationTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAuthorizationToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAuthorizationTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDownloadUrlForLayer(request: Operations.GetDownloadUrlForLayerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetDownloadUrlForLayerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only get URLs for image layers that are referenced in an image. When an image is pulled, the GetDownloadUrlForLayer API is called once per image layer that is not already cached. This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the docker CLI to pull, tag, and push images.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getDownloadUrlForLayer({
    xAmzTarget: XAmzTargetGetDownloadUrlForLayer.AmazonEc2ContainerRegistryV20150921GetDownloadUrlForLayer,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetDownloadUrlForLayerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getDownloadUrlForLayer({
    xAmzTarget: XAmzTargetGetDownloadUrlForLayer.AmazonEc2ContainerRegistryV20150921GetDownloadUrlForLayer,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDownloadUrlForLayer](src/models/xamz-target-get-download-url-for-layer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getDownloadUrlForLayer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetDownloadUrlForLayerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getDownloadUrlForLayer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetDownloadUrlForLayerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLifecyclePolicyPreview(request: Operations.GetLifecyclePolicyPreviewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetLifecyclePolicyPreviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the results of the lifecycle policy preview request for the specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getLifecyclePolicyPreview({
    xAmzTarget:
      XAmzTargetGetLifecyclePolicyPreview.AmazonEc2ContainerRegistryV20150921GetLifecyclePolicyPreview,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLifecyclePolicyPreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLifecyclePolicyPreview({
    xAmzTarget:
      XAmzTargetGetLifecyclePolicyPreview.AmazonEc2ContainerRegistryV20150921GetLifecyclePolicyPreview,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLifecyclePolicyPreview](src/models/xamz-target-get-lifecycle-policy-preview.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLifecyclePolicyPreview(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetLifecyclePolicyPreviewError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLifecyclePolicyPreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetLifecyclePolicyPreviewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRegistryCatalogData(request: Operations.GetRegistryCatalogDataRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetRegistryCatalogDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves catalog metadata for a public registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getRegistryCatalogData({
    xAmzTarget: XAmzTargetGetRegistryCatalogData.SpencerFrontendServiceGetRegistryCatalogData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRegistryCatalogDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRegistryCatalogData({
    xAmzTarget: XAmzTargetGetRegistryCatalogData.SpencerFrontendServiceGetRegistryCatalogData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRegistryCatalogData](src/models/xamz-target-get-registry-catalog-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRegistryCatalogData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetRegistryCatalogDataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRegistryCatalogData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetRegistryCatalogDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRegistryScanningConfiguration(request: Operations.GetRegistryScanningConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetRegistryScanningConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the scanning configuration for a registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getRegistryScanningConfiguration({
    xAmzTarget:
      XAmzTargetGetRegistryScanningConfiguration.AmazonEc2ContainerRegistryV20150921GetRegistryScanningConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRegistryScanningConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRegistryScanningConfiguration({
    xAmzTarget:
      XAmzTargetGetRegistryScanningConfiguration.AmazonEc2ContainerRegistryV20150921GetRegistryScanningConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRegistryScanningConfiguration](src/models/xamz-target-get-registry-scanning-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRegistryScanningConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetRegistryScanningConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRegistryScanningConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetRegistryScanningConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRepositoryCatalogData(request: Operations.GetRepositoryCatalogDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetRepositoryCatalogDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve catalog metadata for a repository in a public registry. This metadata is displayed publicly in the Amazon ECR Public Gallery.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getRepositoryCatalogData({
    xAmzTarget: XAmzTargetGetRepositoryCatalogData.SpencerFrontendServiceGetRepositoryCatalogData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRepositoryCatalogDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRepositoryCatalogData({
    xAmzTarget: XAmzTargetGetRepositoryCatalogData.SpencerFrontendServiceGetRepositoryCatalogData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRepositoryCatalogData](src/models/xamz-target-get-repository-catalog-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRepositoryCatalogData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetRepositoryCatalogDataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRepositoryCatalogData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetRepositoryCatalogDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>initiateLayerUpload(request: Operations.InitiateLayerUploadRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.InitiateLayerUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Notifies Amazon ECR that you intend to upload an image layer. When an image is pushed, the InitiateLayerUpload API is called once per image layer that has not already been uploaded. Whether or not an image layer has been uploaded is determined by the BatchCheckLayerAvailability API action. This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the docker CLI to pull, tag, and push images.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.initiateLayerUpload({
    xAmzTarget: XAmzTargetInitiateLayerUpload.AmazonEc2ContainerRegistryV20150921InitiateLayerUpload,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.InitiateLayerUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .initiateLayerUpload({
    xAmzTarget: XAmzTargetInitiateLayerUpload.AmazonEc2ContainerRegistryV20150921InitiateLayerUpload,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetInitiateLayerUpload](src/models/xamz-target-initiate-layer-upload.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.initiateLayerUpload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.InitiateLayerUploadError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.initiateLayerUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.InitiateLayerUploadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImageReferrers(request: Operations.ListImageReferrersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListImageReferrersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the artifacts associated with a specified subject image. The IAM principal invoking this operation must have the ecr:BatchGetImage permission.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listImageReferrers({
    xAmzTarget: XAmzTargetListImageReferrers.AmazonEc2ContainerRegistryV20150921ListImageReferrers,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListImageReferrersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listImageReferrers({
    xAmzTarget: XAmzTargetListImageReferrers.AmazonEc2ContainerRegistryV20150921ListImageReferrers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListImageReferrers](src/models/xamz-target-list-image-referrers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listImageReferrers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListImageReferrersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listImageReferrers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListImageReferrersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the tags for an Amazon ECR resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerRegistryV20150921ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonEc2ContainerRegistryV20150921ListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccountSetting(request: Operations.PutAccountSettingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutAccountSettingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows you to change the basic scan type version or registry policy scope.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putAccountSetting({
    xAmzTarget: XAmzTargetPutAccountSetting.AmazonEc2ContainerRegistryV20150921PutAccountSetting,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutAccountSettingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putAccountSetting({
    xAmzTarget: XAmzTargetPutAccountSetting.AmazonEc2ContainerRegistryV20150921PutAccountSetting,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAccountSetting](src/models/xamz-target-put-account-setting.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putAccountSetting(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutAccountSettingError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putAccountSetting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutAccountSettingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putImageScanningConfiguration(request: Operations.PutImageScanningConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutImageScanningConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The PutImageScanningConfiguration API is being deprecated, in favor of specifying the image scanning configuration at the registry level. For more information, see PutRegistryScanningConfiguration. Updates the image scanning configuration for the specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putImageScanningConfiguration({
    xAmzTarget:
      XAmzTargetPutImageScanningConfiguration.AmazonEc2ContainerRegistryV20150921PutImageScanningConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutImageScanningConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putImageScanningConfiguration({
    xAmzTarget:
      XAmzTargetPutImageScanningConfiguration.AmazonEc2ContainerRegistryV20150921PutImageScanningConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutImageScanningConfiguration](src/models/xamz-target-put-image-scanning-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putImageScanningConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutImageScanningConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putImageScanningConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutImageScanningConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putImageTagMutability(request: Operations.PutImageTagMutabilityRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutImageTagMutabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the image tag mutability settings for the specified repository. For more information, see Image tag mutability in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putImageTagMutability({
    xAmzTarget: XAmzTargetPutImageTagMutability.AmazonEc2ContainerRegistryV20150921PutImageTagMutability,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutImageTagMutabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putImageTagMutability({
    xAmzTarget: XAmzTargetPutImageTagMutability.AmazonEc2ContainerRegistryV20150921PutImageTagMutability,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutImageTagMutability](src/models/xamz-target-put-image-tag-mutability.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putImageTagMutability(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutImageTagMutabilityError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putImageTagMutability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutImageTagMutabilityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRegistryCatalogData(request: Operations.PutRegistryCatalogDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutRegistryCatalogDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create or update the catalog data for a public registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putRegistryCatalogData({
    xAmzTarget: XAmzTargetPutRegistryCatalogData.SpencerFrontendServicePutRegistryCatalogData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutRegistryCatalogDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putRegistryCatalogData({
    xAmzTarget: XAmzTargetPutRegistryCatalogData.SpencerFrontendServicePutRegistryCatalogData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRegistryCatalogData](src/models/xamz-target-put-registry-catalog-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putRegistryCatalogData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutRegistryCatalogDataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putRegistryCatalogData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutRegistryCatalogDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRegistryScanningConfiguration(request: Operations.PutRegistryScanningConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutRegistryScanningConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the scanning configuration for your private registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putRegistryScanningConfiguration({
    xAmzTarget:
      XAmzTargetPutRegistryScanningConfiguration.AmazonEc2ContainerRegistryV20150921PutRegistryScanningConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutRegistryScanningConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putRegistryScanningConfiguration({
    xAmzTarget:
      XAmzTargetPutRegistryScanningConfiguration.AmazonEc2ContainerRegistryV20150921PutRegistryScanningConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRegistryScanningConfiguration](src/models/xamz-target-put-registry-scanning-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putRegistryScanningConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutRegistryScanningConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putRegistryScanningConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutRegistryScanningConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putReplicationConfiguration(request: Operations.PutReplicationConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutReplicationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the replication configuration for a registry. The existing replication configuration for a repository can be retrieved with the DescribeRegistry API action. The first time the PutReplicationConfiguration API is called, a service-linked IAM role is created in your account for the replication process. For more information, see Using service-linked roles for Amazon ECR in the Amazon Elastic Container Registry User Guide. For more information on the custom role for replication, see Creating an IAM role for replication. When configuring cross-account replication, the destination account must grant the source account permission to replicate. This permission is controlled using a registry permissions policy. For more information, see PutRegistryPolicy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putReplicationConfiguration({
    xAmzTarget:
      XAmzTargetPutReplicationConfiguration.AmazonEc2ContainerRegistryV20150921PutReplicationConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutReplicationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putReplicationConfiguration({
    xAmzTarget:
      XAmzTargetPutReplicationConfiguration.AmazonEc2ContainerRegistryV20150921PutReplicationConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutReplicationConfiguration](src/models/xamz-target-put-replication-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putReplicationConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutReplicationConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putReplicationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutReplicationConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRepositoryCatalogData(request: Operations.PutRepositoryCatalogDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutRepositoryCatalogDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the catalog data for a repository in a public registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putRepositoryCatalogData({
    xAmzTarget: XAmzTargetPutRepositoryCatalogData.SpencerFrontendServicePutRepositoryCatalogData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutRepositoryCatalogDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putRepositoryCatalogData({
    xAmzTarget: XAmzTargetPutRepositoryCatalogData.SpencerFrontendServicePutRepositoryCatalogData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRepositoryCatalogData](src/models/xamz-target-put-repository-catalog-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putRepositoryCatalogData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutRepositoryCatalogDataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putRepositoryCatalogData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutRepositoryCatalogDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startImageScan(request: Operations.StartImageScanRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartImageScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a basic image vulnerability scan. A basic image scan can only be started once per 24 hours on an individual image. This limit includes if an image was scanned on initial push. You can start up to 100,000 basic scans per 24 hours. This limit includes both scans on initial push and scans initiated by the StartImageScan API. For more information, see Basic scanning in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startImageScan({
    xAmzTarget: XAmzTargetStartImageScan.AmazonEc2ContainerRegistryV20150921StartImageScan,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartImageScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startImageScan({ xAmzTarget: XAmzTargetStartImageScan.AmazonEc2ContainerRegistryV20150921StartImageScan })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartImageScan](src/models/xamz-target-start-image-scan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startImageScan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartImageScanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startImageScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartImageScanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startLifecyclePolicyPreview(request: Operations.StartLifecyclePolicyPreviewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartLifecyclePolicyPreviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a preview of a lifecycle policy for the specified repository. This allows you to see the results before associating the lifecycle policy with the repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startLifecyclePolicyPreview({
    xAmzTarget:
      XAmzTargetStartLifecyclePolicyPreview.AmazonEc2ContainerRegistryV20150921StartLifecyclePolicyPreview,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartLifecyclePolicyPreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startLifecyclePolicyPreview({
    xAmzTarget:
      XAmzTargetStartLifecyclePolicyPreview.AmazonEc2ContainerRegistryV20150921StartLifecyclePolicyPreview,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartLifecyclePolicyPreview](src/models/xamz-target-start-lifecycle-policy-preview.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startLifecyclePolicyPreview(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartLifecyclePolicyPreviewError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startLifecyclePolicyPreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartLifecyclePolicyPreviewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({
    xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerRegistryV20150921TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.AmazonEc2ContainerRegistryV20150921TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specified tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerRegistryV20150921UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.AmazonEc2ContainerRegistryV20150921UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateImageStorageClass(request: Operations.UpdateImageStorageClassRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateImageStorageClassError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Transitions an image between storage classes. You can transition images from Amazon ECR standard storage class to Amazon ECR archival storage class for long-term storage, or restore archived images back to Amazon ECR standard.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateImageStorageClass({
    xAmzTarget: XAmzTargetUpdateImageStorageClass.AmazonEc2ContainerRegistryV20150921UpdateImageStorageClass,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateImageStorageClassError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateImageStorageClass({
    xAmzTarget: XAmzTargetUpdateImageStorageClass.AmazonEc2ContainerRegistryV20150921UpdateImageStorageClass,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateImageStorageClass](src/models/xamz-target-update-image-storage-class.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateImageStorageClass(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateImageStorageClassError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateImageStorageClass(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateImageStorageClassError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>uploadLayerPart(request: Operations.UploadLayerPartRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UploadLayerPartError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Uploads an image layer part to Amazon ECR. When an image is pushed, each new image layer is uploaded in parts. The maximum size of each image layer part can be 20971520 bytes (or about 20MB). The UploadLayerPart API is called once per each new image layer part. This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the docker CLI to pull, tag, and push images.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.uploadLayerPart({
    xAmzTarget: XAmzTargetUploadLayerPart.AmazonEc2ContainerRegistryV20150921UploadLayerPart,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UploadLayerPartError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .uploadLayerPart({
    xAmzTarget: XAmzTargetUploadLayerPart.AmazonEc2ContainerRegistryV20150921UploadLayerPart,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUploadLayerPart](src/models/xamz-target-upload-layer-part.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.uploadLayerPart(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UploadLayerPartError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.uploadLayerPart(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UploadLayerPartError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PullThroughCacheRuleApi

> Source: [PullThroughCacheRuleApi](src/resources/pull-through-cache-rule-api.ts)

<details>
<summary><code>createPullThroughCacheRule(request: PullThroughCacheRuleApi.CreatePullThroughCacheRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PullThroughCacheRuleApi.CreatePullThroughCacheRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a pull through cache rule. A pull through cache rule provides a way to cache images from an upstream registry source in your Amazon ECR private registry. For more information, see Using pull through cache rules in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullThroughCacheRuleApi.createPullThroughCacheRule({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi.AmazonEc2ContainerRegistryV20150921CreatePullThroughCacheRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullThroughCacheRuleApi.CreatePullThroughCacheRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullThroughCacheRuleApi
  .createPullThroughCacheRule({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi.AmazonEc2ContainerRegistryV20150921CreatePullThroughCacheRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi](src/models/xamz-target-amazon-elastic-container-registry-pull-through-cache-rule-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullThroughCacheRuleApi.createPullThroughCacheRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullThroughCacheRuleApi.CreatePullThroughCacheRuleError](src/resources/pull-through-cache-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullThroughCacheRuleApi.createPullThroughCacheRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullThroughCacheRuleApi.CreatePullThroughCacheRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePullThroughCacheRule(request: PullThroughCacheRuleApi.DeletePullThroughCacheRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PullThroughCacheRuleApi.DeletePullThroughCacheRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a pull through cache rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullThroughCacheRuleApi.deletePullThroughCacheRule({
    xAmzTarget:
      XAmzTargetDeletePullThroughCacheRule.AmazonEc2ContainerRegistryV20150921DeletePullThroughCacheRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullThroughCacheRuleApi.DeletePullThroughCacheRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullThroughCacheRuleApi
  .deletePullThroughCacheRule({
    xAmzTarget:
      XAmzTargetDeletePullThroughCacheRule.AmazonEc2ContainerRegistryV20150921DeletePullThroughCacheRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePullThroughCacheRule](src/models/xamz-target-delete-pull-through-cache-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullThroughCacheRuleApi.deletePullThroughCacheRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullThroughCacheRuleApi.DeletePullThroughCacheRuleError](src/resources/pull-through-cache-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullThroughCacheRuleApi.deletePullThroughCacheRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullThroughCacheRuleApi.DeletePullThroughCacheRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePullThroughCacheRules(request: PullThroughCacheRuleApi.DescribePullThroughCacheRulesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PullThroughCacheRuleApi.DescribePullThroughCacheRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the pull through cache rules for a registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullThroughCacheRuleApi.describePullThroughCacheRules({
    xAmzTarget:
      XAmzTargetDescribePullThroughCacheRules.AmazonEc2ContainerRegistryV20150921DescribePullThroughCacheRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullThroughCacheRuleApi.DescribePullThroughCacheRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullThroughCacheRuleApi
  .describePullThroughCacheRules({
    xAmzTarget:
      XAmzTargetDescribePullThroughCacheRules.AmazonEc2ContainerRegistryV20150921DescribePullThroughCacheRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePullThroughCacheRules](src/models/xamz-target-describe-pull-through-cache-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullThroughCacheRuleApi.describePullThroughCacheRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullThroughCacheRuleApi.DescribePullThroughCacheRulesError](src/resources/pull-through-cache-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullThroughCacheRuleApi.describePullThroughCacheRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullThroughCacheRuleApi.DescribePullThroughCacheRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePullThroughCacheRule(request: PullThroughCacheRuleApi.UpdatePullThroughCacheRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PullThroughCacheRuleApi.UpdatePullThroughCacheRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing pull through cache rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullThroughCacheRuleApi.updatePullThroughCacheRule({
    xAmzTarget:
      XAmzTargetUpdatePullThroughCacheRule.AmazonEc2ContainerRegistryV20150921UpdatePullThroughCacheRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullThroughCacheRuleApi.UpdatePullThroughCacheRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullThroughCacheRuleApi
  .updatePullThroughCacheRule({
    xAmzTarget:
      XAmzTargetUpdatePullThroughCacheRule.AmazonEc2ContainerRegistryV20150921UpdatePullThroughCacheRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePullThroughCacheRule](src/models/xamz-target-update-pull-through-cache-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullThroughCacheRuleApi.updatePullThroughCacheRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullThroughCacheRuleApi.UpdatePullThroughCacheRuleError](src/resources/pull-through-cache-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullThroughCacheRuleApi.updatePullThroughCacheRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullThroughCacheRuleApi.UpdatePullThroughCacheRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>validatePullThroughCacheRule(request: PullThroughCacheRuleApi.ValidatePullThroughCacheRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PullThroughCacheRuleApi.ValidatePullThroughCacheRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Validates an existing pull through cache rule for an upstream registry that requires authentication. This will retrieve the contents of the Amazon Web Services Secrets Manager secret, verify the syntax, and then validate that authentication to the upstream registry is successful.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullThroughCacheRuleApi.validatePullThroughCacheRule({
    xAmzTarget:
      XAmzTargetValidatePullThroughCacheRule.AmazonEc2ContainerRegistryV20150921ValidatePullThroughCacheRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullThroughCacheRuleApi.ValidatePullThroughCacheRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullThroughCacheRuleApi
  .validatePullThroughCacheRule({
    xAmzTarget:
      XAmzTargetValidatePullThroughCacheRule.AmazonEc2ContainerRegistryV20150921ValidatePullThroughCacheRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetValidatePullThroughCacheRule](src/models/xamz-target-validate-pull-through-cache-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullThroughCacheRuleApi.validatePullThroughCacheRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullThroughCacheRuleApi.ValidatePullThroughCacheRuleError](src/resources/pull-through-cache-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullThroughCacheRuleApi.validatePullThroughCacheRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullThroughCacheRuleApi.ValidatePullThroughCacheRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PullTimeUpdateExclusion

> Source: [PullTimeUpdateExclusion](src/resources/pull-time-update-exclusion.ts)

<details>
<summary><code>deregisterPullTimeUpdateExclusion(request: PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a principal from the pull time update exclusion list for a registry. Once removed, Amazon ECR will resume updating the pull time if the specified principal pulls an image.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullTimeUpdateExclusion.deregisterPullTimeUpdateExclusion({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi.AmazonEc2ContainerRegistryV20150921DeregisterPullTimeUpdateExclusion,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullTimeUpdateExclusion
  .deregisterPullTimeUpdateExclusion({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi.AmazonEc2ContainerRegistryV20150921DeregisterPullTimeUpdateExclusion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi](src/models/xamz-target-amazon-elastic-container-registry-pull-time-update-exclusion-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullTimeUpdateExclusion.deregisterPullTimeUpdateExclusion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionError](src/resources/pull-time-update-exclusion.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullTimeUpdateExclusion.deregisterPullTimeUpdateExclusion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPullTimeUpdateExclusions(request: PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the IAM principals that are excluded from having their image pull times recorded.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullTimeUpdateExclusion.listPullTimeUpdateExclusions({
    xAmzTarget:
      XAmzTargetListPullTimeUpdateExclusions.AmazonEc2ContainerRegistryV20150921ListPullTimeUpdateExclusions,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullTimeUpdateExclusion
  .listPullTimeUpdateExclusions({
    xAmzTarget:
      XAmzTargetListPullTimeUpdateExclusions.AmazonEc2ContainerRegistryV20150921ListPullTimeUpdateExclusions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPullTimeUpdateExclusions](src/models/xamz-target-list-pull-time-update-exclusions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullTimeUpdateExclusion.listPullTimeUpdateExclusions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsError](src/resources/pull-time-update-exclusion.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullTimeUpdateExclusion.listPullTimeUpdateExclusions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerPullTimeUpdateExclusion(request: PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an IAM principal to the pull time update exclusion list for a registry. Amazon ECR will not record the pull time if an excluded principal pulls an image.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullTimeUpdateExclusion.registerPullTimeUpdateExclusion({
    xAmzTarget:
      XAmzTargetRegisterPullTimeUpdateExclusion.AmazonEc2ContainerRegistryV20150921RegisterPullTimeUpdateExclusion,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullTimeUpdateExclusion
  .registerPullTimeUpdateExclusion({
    xAmzTarget:
      XAmzTargetRegisterPullTimeUpdateExclusion.AmazonEc2ContainerRegistryV20150921RegisterPullTimeUpdateExclusion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterPullTimeUpdateExclusion](src/models/xamz-target-register-pull-time-update-exclusion.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullTimeUpdateExclusion.registerPullTimeUpdateExclusion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionError](src/resources/pull-time-update-exclusion.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullTimeUpdateExclusion.registerPullTimeUpdateExclusion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RegistryPolicy

> Source: [RegistryPolicy](src/resources/registry-policy.ts)

<details>
<summary><code>deleteRegistryPolicy(request: RegistryPolicy.DeleteRegistryPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, RegistryPolicy.DeleteRegistryPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the registry permissions policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.registryPolicy.deleteRegistryPolicy({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi.AmazonEc2ContainerRegistryV20150921DeleteRegistryPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type RegistryPolicy.DeleteRegistryPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.registryPolicy
  .deleteRegistryPolicy({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi.AmazonEc2ContainerRegistryV20150921DeleteRegistryPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi](src/models/xamz-target-amazon-elastic-container-registry-registry-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.registryPolicy.deleteRegistryPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RegistryPolicy.DeleteRegistryPolicyError](src/resources/registry-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.registryPolicy.deleteRegistryPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RegistryPolicy.DeleteRegistryPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRegistryPolicy(request: RegistryPolicy.GetRegistryPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, RegistryPolicy.GetRegistryPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the permissions policy for a registry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.registryPolicy.getRegistryPolicy({
    xAmzTarget: XAmzTargetGetRegistryPolicy.AmazonEc2ContainerRegistryV20150921GetRegistryPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type RegistryPolicy.GetRegistryPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.registryPolicy
  .getRegistryPolicy({
    xAmzTarget: XAmzTargetGetRegistryPolicy.AmazonEc2ContainerRegistryV20150921GetRegistryPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRegistryPolicy](src/models/xamz-target-get-registry-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.registryPolicy.getRegistryPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RegistryPolicy.GetRegistryPolicyError](src/resources/registry-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.registryPolicy.getRegistryPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RegistryPolicy.GetRegistryPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRegistryPolicy(request: RegistryPolicy.PutRegistryPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RegistryPolicy.PutRegistryPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the permissions policy for your registry. A registry policy is used to specify permissions for another Amazon Web Services account and is used when configuring cross-account replication. For more information, see Registry permissions in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.registryPolicy.putRegistryPolicy({
    xAmzTarget: XAmzTargetPutRegistryPolicy.AmazonEc2ContainerRegistryV20150921PutRegistryPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type RegistryPolicy.PutRegistryPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.registryPolicy
  .putRegistryPolicy({
    xAmzTarget: XAmzTargetPutRegistryPolicy.AmazonEc2ContainerRegistryV20150921PutRegistryPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRegistryPolicy](src/models/xamz-target-put-registry-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.registryPolicy.putRegistryPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RegistryPolicy.PutRegistryPolicyError](src/resources/registry-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.registryPolicy.putRegistryPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RegistryPolicy.PutRegistryPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ReplicationBackfill

> Source: [ReplicationBackfill](src/resources/replication-backfill.ts)

<details>
<summary><code>listReplicationBackfills(request: ReplicationBackfill.ListReplicationBackfillsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationBackfill.ListReplicationBackfillsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the replication backfills for a registry, including their status and progress. Replication backfills that have reached a terminal status are retained for 90 days after they end, after which they are no longer returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationBackfill.listReplicationBackfills({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi.AmazonEc2ContainerRegistryV20150921ListReplicationBackfills,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationBackfill.ListReplicationBackfillsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationBackfill
  .listReplicationBackfills({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi.AmazonEc2ContainerRegistryV20150921ListReplicationBackfills,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi](src/models/xamz-target-amazon-elastic-container-registry-replication-backfill-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationBackfill.listReplicationBackfills(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationBackfill.ListReplicationBackfillsError](src/resources/replication-backfill.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationBackfill.listReplicationBackfills(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationBackfill.ListReplicationBackfillsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReplicationBackfill(request: ReplicationBackfill.StartReplicationBackfillRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationBackfill.StartReplicationBackfillError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a replication backfill for a registry. A replication backfill replicates a registry's existing images that match its replication configuration to the specified destination. Use the DescribeReplicationBackfillResults operation to monitor the progress of a replication backfill, and to retrieve its per-image results after it reaches a terminal status. The destination must already be configured in the registry's replication configuration. Only one replication backfill can be in progress for a given destination Region at a time. Starting a replication backfill for a destination Region that already has one in progress fails with a ReplicationBackfillInProgressException. In addition, a registry can have at most 10 replication backfills in progress at once. Starting a replication backfill that would exceed this limit fails with a LimitExceededException.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationBackfill.startReplicationBackfill({
    xAmzTarget:
      XAmzTargetStartReplicationBackfill.AmazonEc2ContainerRegistryV20150921StartReplicationBackfill,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationBackfill.StartReplicationBackfillError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationBackfill
  .startReplicationBackfill({
    xAmzTarget:
      XAmzTargetStartReplicationBackfill.AmazonEc2ContainerRegistryV20150921StartReplicationBackfill,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartReplicationBackfill](src/models/xamz-target-start-replication-backfill.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationBackfill.startReplicationBackfill(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationBackfill.StartReplicationBackfillError](src/resources/replication-backfill.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationBackfill.startReplicationBackfill(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationBackfill.StartReplicationBackfillError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopReplicationBackfill(request: ReplicationBackfill.StopReplicationBackfillRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationBackfill.StopReplicationBackfillError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops an in progress replication backfill for a registry. The backfill to stop is identified by the replicationBackfillId returned by the StartReplicationBackfill operation. Images that have already been replicated are not affected, and replications that are already in progress continue to completion.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationBackfill.stopReplicationBackfill({
    xAmzTarget: XAmzTargetStopReplicationBackfill.AmazonEc2ContainerRegistryV20150921StopReplicationBackfill,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationBackfill.StopReplicationBackfillError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationBackfill
  .stopReplicationBackfill({
    xAmzTarget: XAmzTargetStopReplicationBackfill.AmazonEc2ContainerRegistryV20150921StopReplicationBackfill,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopReplicationBackfill](src/models/xamz-target-stop-replication-backfill.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationBackfill.stopReplicationBackfill(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationBackfill.StopReplicationBackfillError](src/resources/replication-backfill.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationBackfill.stopReplicationBackfill(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationBackfill.StopReplicationBackfillError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RepositoryCreationTemplateApi

> Source: [RepositoryCreationTemplateApi](src/resources/repository-creation-template-api.ts)

<details>
<summary><code>createRepositoryCreationTemplate(request: RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a repository creation template. This template is used to define the settings for repositories created by Amazon ECR on your behalf. For example, repositories created through pull through cache actions. For more information, see Private repository creation templates in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryCreationTemplateApi.createRepositoryCreationTemplate({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi.AmazonEc2ContainerRegistryV20150921CreateRepositoryCreationTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryCreationTemplateApi
  .createRepositoryCreationTemplate({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi.AmazonEc2ContainerRegistryV20150921CreateRepositoryCreationTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi](src/models/xamz-target-amazon-elastic-container-registry-repository-creation-template-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryCreationTemplateApi.createRepositoryCreationTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateError](src/resources/repository-creation-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryCreationTemplateApi.createRepositoryCreationTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRepositoryCreationTemplate(request: RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a repository creation template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryCreationTemplateApi.deleteRepositoryCreationTemplate({
    xAmzTarget:
      XAmzTargetDeleteRepositoryCreationTemplate.AmazonEc2ContainerRegistryV20150921DeleteRepositoryCreationTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryCreationTemplateApi
  .deleteRepositoryCreationTemplate({
    xAmzTarget:
      XAmzTargetDeleteRepositoryCreationTemplate.AmazonEc2ContainerRegistryV20150921DeleteRepositoryCreationTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRepositoryCreationTemplate](src/models/xamz-target-delete-repository-creation-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryCreationTemplateApi.deleteRepositoryCreationTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateError](src/resources/repository-creation-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryCreationTemplateApi.deleteRepositoryCreationTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRepositoryCreationTemplates(request: RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about the repository creation templates in a registry. The prefixes request parameter can be used to return the details for a specific repository creation template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryCreationTemplateApi.describeRepositoryCreationTemplates({
    xAmzTarget:
      XAmzTargetDescribeRepositoryCreationTemplates.AmazonEc2ContainerRegistryV20150921DescribeRepositoryCreationTemplates,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryCreationTemplateApi
  .describeRepositoryCreationTemplates({
    xAmzTarget:
      XAmzTargetDescribeRepositoryCreationTemplates.AmazonEc2ContainerRegistryV20150921DescribeRepositoryCreationTemplates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRepositoryCreationTemplates](src/models/xamz-target-describe-repository-creation-templates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryCreationTemplateApi.describeRepositoryCreationTemplates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesError](src/resources/repository-creation-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryCreationTemplateApi.describeRepositoryCreationTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRepositoryCreationTemplate(request: RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing repository creation template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryCreationTemplateApi.updateRepositoryCreationTemplate({
    xAmzTarget:
      XAmzTargetUpdateRepositoryCreationTemplate.AmazonEc2ContainerRegistryV20150921UpdateRepositoryCreationTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryCreationTemplateApi
  .updateRepositoryCreationTemplate({
    xAmzTarget:
      XAmzTargetUpdateRepositoryCreationTemplate.AmazonEc2ContainerRegistryV20150921UpdateRepositoryCreationTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRepositoryCreationTemplate](src/models/xamz-target-update-repository-creation-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryCreationTemplateApi.updateRepositoryCreationTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateError](src/resources/repository-creation-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryCreationTemplateApi.updateRepositoryCreationTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RepositoryPolicy

> Source: [RepositoryPolicy](src/resources/repository-policy.ts)

<details>
<summary><code>deleteRepositoryPolicy(request: RepositoryPolicy.DeleteRepositoryPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryPolicy.DeleteRepositoryPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the repository policy associated with the specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryPolicy.deleteRepositoryPolicy({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi.AmazonEc2ContainerRegistryV20150921DeleteRepositoryPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryPolicy.DeleteRepositoryPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryPolicy
  .deleteRepositoryPolicy({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi.AmazonEc2ContainerRegistryV20150921DeleteRepositoryPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi](src/models/xamz-target-amazon-elastic-container-registry-repository-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryPolicy.deleteRepositoryPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryPolicy.DeleteRepositoryPolicyError](src/resources/repository-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryPolicy.deleteRepositoryPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryPolicy.DeleteRepositoryPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRepositoryPolicy(request: RepositoryPolicy.GetRepositoryPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryPolicy.GetRepositoryPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the repository policy for the specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryPolicy.getRepositoryPolicy({
    xAmzTarget: XAmzTargetGetRepositoryPolicy.AmazonEc2ContainerRegistryV20150921GetRepositoryPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryPolicy.GetRepositoryPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryPolicy
  .getRepositoryPolicy({
    xAmzTarget: XAmzTargetGetRepositoryPolicy.AmazonEc2ContainerRegistryV20150921GetRepositoryPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRepositoryPolicy](src/models/xamz-target-get-repository-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryPolicy.getRepositoryPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryPolicy.GetRepositoryPolicyError](src/resources/repository-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryPolicy.getRepositoryPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryPolicy.GetRepositoryPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setRepositoryPolicy(request: RepositoryPolicy.SetRepositoryPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryPolicy.SetRepositoryPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a repository policy to the specified repository to control access permissions. For more information, see Amazon ECR Repository policies in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryPolicy.setRepositoryPolicy({
    xAmzTarget: XAmzTargetSetRepositoryPolicy.AmazonEc2ContainerRegistryV20150921SetRepositoryPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryPolicy.SetRepositoryPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryPolicy
  .setRepositoryPolicy({
    xAmzTarget: XAmzTargetSetRepositoryPolicy.AmazonEc2ContainerRegistryV20150921SetRepositoryPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetRepositoryPolicy](src/models/xamz-target-set-repository-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryPolicy.setRepositoryPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryPolicy.SetRepositoryPolicyError](src/resources/repository-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryPolicy.setRepositoryPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryPolicy.SetRepositoryPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SigningConfigurationApi

> Source: [SigningConfigurationApi](src/resources/signing-configuration-api.ts)

<details>
<summary><code>deleteSigningConfiguration(request: SigningConfigurationApi.DeleteSigningConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, SigningConfigurationApi.DeleteSigningConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the registry's signing configuration. Images pushed after deletion of the signing configuration will no longer be automatically signed. For more information, see Managed signing in the Amazon Elastic Container Registry User Guide. Deleting the signing configuration does not affect existing image signatures.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.signingConfigurationApi.deleteSigningConfiguration({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi.AmazonEc2ContainerRegistryV20150921DeleteSigningConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SigningConfigurationApi.DeleteSigningConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signingConfigurationApi
  .deleteSigningConfiguration({
    xAmzTarget:
      XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi.AmazonEc2ContainerRegistryV20150921DeleteSigningConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi](src/models/xamz-target-amazon-elastic-container-registry-signing-configuration-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signingConfigurationApi.deleteSigningConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SigningConfigurationApi.DeleteSigningConfigurationError](src/resources/signing-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signingConfigurationApi.deleteSigningConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SigningConfigurationApi.DeleteSigningConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSigningConfiguration(request: SigningConfigurationApi.GetSigningConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, SigningConfigurationApi.GetSigningConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the registry's signing configuration, which defines rules for automatically signing images using Amazon Web Services Signer. For more information, see Managed signing in the Amazon Elastic Container Registry User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.signingConfigurationApi.getSigningConfiguration({
    xAmzTarget: XAmzTargetGetSigningConfiguration.AmazonEc2ContainerRegistryV20150921GetSigningConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SigningConfigurationApi.GetSigningConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signingConfigurationApi
  .getSigningConfiguration({
    xAmzTarget: XAmzTargetGetSigningConfiguration.AmazonEc2ContainerRegistryV20150921GetSigningConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSigningConfiguration](src/models/xamz-target-get-signing-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signingConfigurationApi.getSigningConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SigningConfigurationApi.GetSigningConfigurationError](src/resources/signing-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signingConfigurationApi.getSigningConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SigningConfigurationApi.GetSigningConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putSigningConfiguration(request: SigningConfigurationApi.PutSigningConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SigningConfigurationApi.PutSigningConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the registry's signing configuration, which defines rules for automatically signing images with Amazon Web Services Signer. For more information, see Managed signing in the Amazon Elastic Container Registry User Guide. To successfully generate a signature, the IAM principal pushing images must have permission to sign payloads with the Amazon Web Services Signer signing profile referenced in the signing configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.signingConfigurationApi.putSigningConfiguration({
    xAmzTarget: XAmzTargetPutSigningConfiguration.AmazonEc2ContainerRegistryV20150921PutSigningConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SigningConfigurationApi.PutSigningConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signingConfigurationApi
  .putSigningConfiguration({
    xAmzTarget: XAmzTargetPutSigningConfiguration.AmazonEc2ContainerRegistryV20150921PutSigningConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutSigningConfiguration](src/models/xamz-target-put-signing-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signingConfigurationApi.putSigningConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SigningConfigurationApi.PutSigningConfigurationError](src/resources/signing-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signingConfigurationApi.putSigningConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SigningConfigurationApi.PutSigningConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEcrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

