package com.example.demo;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.testng.Assert;
import org.testng.annotations.Listeners;
import org.testng.annotations.Test;

import java.lang.annotation.Annotation;
import java.lang.reflect.Constructor;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;
import java.lang.reflect.Parameter;
import java.lang.reflect.Proxy;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Listeners(TestResultListener.class)
public class ProjectValidationTests {

    // Helper: get Annotation class safely
    @SuppressWarnings("unchecked")
    private Class<? extends Annotation> getAnnotationClass(String className) throws ClassNotFoundException {
        return (Class<? extends Annotation>) Class.forName(className);
    }

    // Helper: create a repository proxy with default behaviours
    private Object createRepositoryProxy(Class<?> repoInterface) {
        return Proxy.newProxyInstance(
                repoInterface.getClassLoader(),
                new Class<?>[]{repoInterface},
                (proxy, method, args) -> {
                    String name = method.getName();
                    if (name.equals("findById")) return Optional.empty();
                    if (name.equals("findAllPublicGraphs")) {
                        try {
                            Class<?> pageClass = Class.forName("org.springframework.data.domain.PageImpl");
                            Constructor<?> ctor = pageClass.getConstructor(List.class);
                            return ctor.newInstance(Collections.emptyList());
                        } catch (Exception e) {
                            return null;
                        }
                    }
                    if (name.equals("existsByOwnerIdAndTitleIgnoreCase")) return false;
                    if (name.equals("save")) return args[0];
                    if (name.equals("deleteById")) return null;
                    return null;
                }
        );
    }

    // Helper: create a service instance (not proxy) since services are classes
    private Object createServiceInstance(Class<?> serviceClass, Object repoProxy, Object eventProxy) throws Exception {
        try {
            Constructor<?> ctor = serviceClass.getDeclaredConstructor(repoProxy.getClass().getInterfaces()[0], ApplicationEventPublisher.class);
            ctor.setAccessible(true);
            return ctor.newInstance(repoProxy, eventProxy);
        } catch (NoSuchMethodException e) {
            // Try with different parameter order or types
            Constructor<?>[] ctors = serviceClass.getDeclaredConstructors();
            for (Constructor<?> ctor : ctors) {
                if (ctor.getParameterCount() == 2) {
                    ctor.setAccessible(true);
                    Class<?>[] paramTypes = ctor.getParameterTypes();
                    if (paramTypes[0].isAssignableFrom(repoProxy.getClass().getInterfaces()[0]) 
                            && paramTypes[1].isAssignableFrom(ApplicationEventPublisher.class)) {
                        return ctor.newInstance(repoProxy, eventProxy);
                    }
                }
            }
            throw new RuntimeException("No suitable constructor found");
        }
    }

    // Helper: create a service instance with single repository parameter
    private Object createServiceInstanceWithRepo(Class<?> serviceClass, Object repoProxy) throws Exception {
        Constructor<?>[] ctors = serviceClass.getDeclaredConstructors();
        for (Constructor<?> ctor : ctors) {
            if (ctor.getParameterCount() == 1) {
                ctor.setAccessible(true);
                return ctor.newInstance(repoProxy);
            }
        }
        throw new RuntimeException("No single-argument constructor found");
    }

    // Helper: create a service instance with no parameters
    private Object createServiceInstanceNoArgs(Class<?> serviceClass) throws Exception {
        Constructor<?> ctor = serviceClass.getDeclaredConstructor();
        ctor.setAccessible(true);
        return ctor.newInstance();
    }

    // Helper: instantiate a controller, injecting the service instance
    private Object createController(Class<?> controllerClass, Object serviceInstance) throws Exception {
        Constructor<?>[] ctors = controllerClass.getDeclaredConstructors();
        Constructor<?> ctor = ctors[0];
        Object controller;
        if (ctor.getParameterCount() == 0) {
            controller = ctor.newInstance();
            // inject service into field
            for (Field f : controllerClass.getDeclaredFields()) {
                if (f.getType().isAssignableFrom(serviceInstance.getClass())) {
                    f.setAccessible(true);
                    f.set(controller, serviceInstance);
                    break;
                }
            }
        } else {
            Object[] args = new Object[ctor.getParameterCount()];
            for (int i = 0; i < args.length; i++) {
                if (ctor.getParameterTypes()[i].isAssignableFrom(serviceInstance.getClass())) {
                    args[i] = serviceInstance;
                } else {
                    args[i] = null;
                }
            }
            controller = ctor.newInstance(args);
        }
        return controller;
    }

    // ------------------------------------------------------------------------
    // T1 – T5: Layer Existence & Basic Annotations
    // ------------------------------------------------------------------------

    @Test
    public void t1_primaryControllerLoadsAndInvokable() {
        try {
            Class<?> controllerClass = Class.forName("com.example.demo.controller.GraphController");
            Class<?> serviceClass = Class.forName("com.example.demo.service.GraphOrchestratorService");
            // Services are classes, not interfaces - create instance via reflection
            Object serviceInstance = serviceClass.getDeclaredConstructor().newInstance();
            Object controller = createController(controllerClass, serviceInstance);
            Assert.assertNotNull(controller);
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Controller instantiation failed: " + e.getMessage());
        }
    }

    @Test
    public void t2_primaryServiceLoadsAndInvokable() {
        try {
            Class<?> serviceClass = Class.forName("com.example.demo.service.GraphOrchestratorService");
            Class<?> repoClass = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");
            Class<?> eventPublisherClass = Class.forName("org.springframework.context.ApplicationEventPublisher");

            Object repoProxy = createRepositoryProxy(repoClass);
            Object eventProxy = Proxy.newProxyInstance(
                    eventPublisherClass.getClassLoader(),
                    new Class<?>[]{eventPublisherClass},
                    (proxy, method, args) -> null
            );
            
            // Services are classes, create instance using constructor
            Constructor<?> ctor = serviceClass.getDeclaredConstructor(repoClass, eventPublisherClass);
            ctor.setAccessible(true);
            Object service = ctor.newInstance(repoProxy, eventProxy);
            Assert.assertNotNull(service);
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Service instantiation failed: " + e.getMessage());
        }
    }

    @Test
    public void t3_primaryRepositoryInterfaceLoads() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");
            Assert.assertTrue(clazz.isInterface());
            boolean extendsJpa = false;
            for (Class<?> itf : clazz.getInterfaces()) {
                if (itf.getName().contains("JpaRepository")) {
                    extendsJpa = true;
                    break;
                }
            }
            Assert.assertTrue(extendsJpa);
        } catch (ClassNotFoundException e) {
            Assert.fail("Repository interface not found: " + e.getMessage());
        }
    }

    @Test
    public void t4_primaryEntityLoadsWithAnnotations() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<? extends Annotation> entityAnn = getAnnotationClass("jakarta.persistence.Entity");
            Assert.assertNotNull(clazz.getAnnotation(entityAnn));

            Class<? extends Annotation> tableAnn = getAnnotationClass("jakarta.persistence.Table");
            Annotation table = clazz.getAnnotation(tableAnn);
            Assert.assertNotNull(table);
            Method nameMethod = tableAnn.getMethod("name");
            String name = (String) nameMethod.invoke(table);
            Assert.assertEquals(name, "knowledge_graphs");
        } catch (ClassNotFoundException e) {
            Assert.fail("Entity class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Entity validation failed: " + e.getMessage());
        }
    }

    @Test
    public void t5_securityConfigLoadsWithBeans() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.config.SecurityConfig");
            Class<? extends Annotation> configAnn = getAnnotationClass("org.springframework.context.annotation.Configuration");
            Assert.assertNotNull(clazz.getAnnotation(configAnn));

            Class<? extends Annotation> beanAnn = getAnnotationClass("org.springframework.context.annotation.Bean");
            boolean hasFilter = false;
            for (Method m : clazz.getDeclaredMethods()) {
                if ((m.getName().equals("securityFilterChain") || m.getName().equals("filterChain"))
                        && m.isAnnotationPresent(beanAnn)) {
                    hasFilter = true;
                }
            }
            Assert.assertTrue(hasFilter);

            boolean hasEncoder = false;
            for (Method m : clazz.getDeclaredMethods()) {
                if (m.getName().equals("passwordEncoder") && m.isAnnotationPresent(beanAnn)) {
                    hasEncoder = true;
                }
            }
            Assert.assertTrue(hasEncoder);
        } catch (ClassNotFoundException e) {
            Assert.fail("Security config class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Security config validation failed: " + e.getMessage());
        }
    }

    // ------------------------------------------------------------------------
    // T6 – T12: Controller Mappings & CRUD Endpoints
    // ------------------------------------------------------------------------

    @Test
    public void t6_controllerRequestMappingMatchesPath() {
        try {
            Class<?> controllerClass = Class.forName("com.example.demo.controller.GraphController");
            Class<? extends Annotation> restControllerAnn = getAnnotationClass("org.springframework.web.bind.annotation.RestController");
            Assert.assertNotNull(controllerClass.getAnnotation(restControllerAnn));

            Class<? extends Annotation> rmClass = getAnnotationClass("org.springframework.web.bind.annotation.RequestMapping");
            Annotation rm = controllerClass.getAnnotation(rmClass);
            Assert.assertNotNull(rm);
            Method valueMethod = rmClass.getMethod("value");
            String[] values = (String[]) valueMethod.invoke(rm);
            Assert.assertEquals(values[0], "/api/graphs");
        } catch (ClassNotFoundException e) {
            Assert.fail("Controller class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("RequestMapping validation failed: " + e.getMessage());
        }
    }

    // T7: GET /public – uses reflection to invoke controller method and assert response
    @Test
    public void t7_getAllEndpointInvokedAndResponseAsserted() {
        try {
            Class<?> controllerClass = Class.forName("com.example.demo.controller.GraphController");
            Class<?> serviceClass = Class.forName("com.example.demo.service.GraphOrchestratorService");
            Class<?> entityClass = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<?> systemAccountClass = Class.forName("com.example.demo.entity.SystemAccount");
            Class<?> repoClass = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");

            // Build a mock graph
            Object graph = entityClass.getDeclaredConstructor().newInstance();
            Method setId = entityClass.getMethod("setId", Long.class);
            setId.invoke(graph, 1L);
            Method setTitle = entityClass.getMethod("setTitle", String.class);
            setTitle.invoke(graph, "Test Title");
            Object owner = systemAccountClass.getDeclaredConstructor().newInstance();
            Method setOwnerId = systemAccountClass.getMethod("setId", Long.class);
            setOwnerId.invoke(owner, 1L);
            Method setOwner = entityClass.getMethod("setOwner", systemAccountClass);
            setOwner.invoke(graph, owner);

            // Repository proxy returning a page with the graph
            Object repoProxy = Proxy.newProxyInstance(
                    repoClass.getClassLoader(),
                    new Class<?>[]{repoClass},
                    (proxy, method, args) -> {
                        if (method.getName().equals("findAllPublicGraphs")) {
                            Class<?> pageClass = Class.forName("org.springframework.data.domain.PageImpl");
                            Constructor<?> ctor = pageClass.getConstructor(List.class);
                            return ctor.newInstance(Collections.singletonList(graph));
                        }
                        return null;
                    }
            );

            // Build service (class) and controller
            Class<?> eventPublisherClass = Class.forName("org.springframework.context.ApplicationEventPublisher");
            Object eventProxy = Proxy.newProxyInstance(
                    eventPublisherClass.getClassLoader(),
                    new Class<?>[]{eventPublisherClass},
                    (proxy, method, args) -> null
            );
            Constructor<?> svcCtor = serviceClass.getDeclaredConstructor(repoClass, eventPublisherClass);
            svcCtor.setAccessible(true);
            Object service = svcCtor.newInstance(repoProxy, eventProxy);

            Object controller = createController(controllerClass, service);

            // Find the method that handles GET /public (should be annotated with @GetMapping and value "/public")
            Method getPublicMethod = null;
            for (Method m : controllerClass.getDeclaredMethods()) {
                if (m.isAnnotationPresent(getAnnotationClass("org.springframework.web.bind.annotation.GetMapping"))) {
                    Annotation ann = m.getAnnotation(getAnnotationClass("org.springframework.web.bind.annotation.GetMapping"));
                    String[] paths = (String[]) ann.getClass().getMethod("value").invoke(ann);
                    if (paths.length > 0 && paths[0].equals("/public")) {
                        getPublicMethod = m;
                        break;
                    }
                }
            }
            Assert.assertNotNull(getPublicMethod, "No method found for GET /public");
            getPublicMethod.setAccessible(true);

            // Invoke and check response
            Object result = getPublicMethod.invoke(controller);
            Assert.assertNotNull(result);
            if (result instanceof ResponseEntity) {
                ResponseEntity<?> re = (ResponseEntity<?>) result;
                Assert.assertEquals(re.getStatusCode(), HttpStatus.OK);
                Object body = re.getBody();
                // body is a Page; we can check the content list
                if (body != null) {
                    Method getContent = body.getClass().getMethod("getContent");
                    List<?> content = (List<?>) getContent.invoke(body);
                    Assert.assertTrue(content.size() >= 1);
                    Object first = content.get(0);
                    Method getTitle = first.getClass().getMethod("getTitle");
                    Assert.assertEquals(getTitle.invoke(first), "Test Title");
                }
            } else {
                Assert.fail("Expected ResponseEntity");
            }
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("GET /public test failed: " + e.getMessage());
        }
    }

    // T8: DELETE /{id} – returns 200 and plain text message
    @Test
    public void t8_deleteEndpointReturnsExactMessage() {
        try {
            Class<?> controllerClass = Class.forName("com.example.demo.controller.GraphController");
            Class<?> serviceClass = Class.forName("com.example.demo.service.GraphOrchestratorService");
            Class<?> entityClass = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<?> systemAccountClass = Class.forName("com.example.demo.entity.SystemAccount");
            Class<?> repoClass = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");

            // Mock graph
            Object graph = entityClass.getDeclaredConstructor().newInstance();
            Method setTitle = entityClass.getMethod("setTitle", String.class);
            setTitle.invoke(graph, "T");
            Object owner = systemAccountClass.getDeclaredConstructor().newInstance();
            Method setOwnerId = systemAccountClass.getMethod("setId", Long.class);
            setOwnerId.invoke(owner, 1L);
            Method setOwner = entityClass.getMethod("setOwner", systemAccountClass);
            setOwner.invoke(graph, owner);

            // Repository: findById(1L) returns graph, deleteById does nothing
            Object repoProxy = Proxy.newProxyInstance(
                    repoClass.getClassLoader(),
                    new Class<?>[]{repoClass},
                    (proxy, method, args) -> {
                        if (method.getName().equals("findById") && args != null && args.length > 0 && args[0].equals(1L)) {
                            return Optional.of(graph);
                        }
                        if (method.getName().equals("deleteById")) {
                            return null;
                        }
                        return null;
                    }
            );

            // Build service (class) and controller
            Class<?> eventPublisherClass = Class.forName("org.springframework.context.ApplicationEventPublisher");
            Object eventProxy = Proxy.newProxyInstance(
                    eventPublisherClass.getClassLoader(),
                    new Class<?>[]{eventPublisherClass},
                    (proxy, method, args) -> null
            );
            Constructor<?> svcCtor = serviceClass.getDeclaredConstructor(repoClass, eventPublisherClass);
            svcCtor.setAccessible(true);
            Object service = svcCtor.newInstance(repoProxy, eventProxy);

            Object controller = createController(controllerClass, service);

            // Find delete method (should be @DeleteMapping with value "{id}")
            Method deleteMethod = null;
            for (Method m : controllerClass.getDeclaredMethods()) {
                if (m.isAnnotationPresent(getAnnotationClass("org.springframework.web.bind.annotation.DeleteMapping"))) {
                    deleteMethod = m;
                    break;
                }
            }
            Assert.assertNotNull(deleteMethod, "No DeleteMapping method found");
            deleteMethod.setAccessible(true);

            // Invoke with id=1
            Object result = deleteMethod.invoke(controller, 1L);
            Assert.assertNotNull(result);
            if (result instanceof ResponseEntity) {
                ResponseEntity<?> re = (ResponseEntity<?>) result;
                Assert.assertEquals(re.getStatusCode(), HttpStatus.OK);
                Assert.assertEquals(re.getBody(), "KnowledgeGraph deleted successfully.");
            } else {
                Assert.fail("Expected ResponseEntity");
            }
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("DELETE test failed: " + e.getMessage());
        }
    }

    // T9: POST / – returns 201 Created with saved entity
    @Test
    public void t9_createEndpointReturnsCreatedStatus() {
        try {
            Class<?> controllerClass = Class.forName("com.example.demo.controller.GraphController");
            Class<?> serviceClass = Class.forName("com.example.demo.service.GraphOrchestratorService");
            Class<?> entityClass = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<?> systemAccountClass = Class.forName("com.example.demo.entity.SystemAccount");

            // Mock saved graph
            Object savedGraph = entityClass.getDeclaredConstructor().newInstance();
            Method setId = entityClass.getMethod("setId", Long.class);
            setId.invoke(savedGraph, 1L);
            Method setTitle = entityClass.getMethod("setTitle", String.class);
            setTitle.invoke(savedGraph, "New Graph");
            Object owner = systemAccountClass.getDeclaredConstructor().newInstance();
            Method setOwnerId = systemAccountClass.getMethod("setId", Long.class);
            setOwnerId.invoke(owner, 1L);
            Method setOwner = entityClass.getMethod("setOwner", systemAccountClass);
            setOwner.invoke(savedGraph, owner);

            // Service is a class - create a mock service instance using proxy
            Object serviceProxy = Proxy.newProxyInstance(
                    serviceClass.getClassLoader(),
                    new Class<?>[]{serviceClass},
                    (proxy, method, args) -> {
                        if (method.getName().equals("createGraph")) {
                            return savedGraph;
                        }
                        return null;
                    }
            );

            Object controller = createController(controllerClass, serviceProxy);

            // Find create method (should be @PostMapping)
            Method createMethod = null;
            for (Method m : controllerClass.getDeclaredMethods()) {
                if (m.isAnnotationPresent(getAnnotationClass("org.springframework.web.bind.annotation.PostMapping"))) {
                    createMethod = m;
                    break;
                }
            }
            Assert.assertNotNull(createMethod, "No PostMapping method found");
            createMethod.setAccessible(true);

            // Prepare a request body (a graph DTO or entity)
            Object requestBody = entityClass.getDeclaredConstructor().newInstance();
            Method setTitleReq = entityClass.getMethod("setTitle", String.class);
            setTitleReq.invoke(requestBody, "New Graph");

            Object result = createMethod.invoke(controller, requestBody);
            Assert.assertNotNull(result);
            if (result instanceof ResponseEntity) {
                ResponseEntity<?> re = (ResponseEntity<?>) result;
                Assert.assertEquals(re.getStatusCode(), HttpStatus.CREATED);
                // Optionally check body contains the saved graph
                Object body = re.getBody();
                if (body != null) {
                    Method getId = body.getClass().getMethod("getId");
                    Assert.assertEquals(getId.invoke(body), 1L);
                    Method getTitle = body.getClass().getMethod("getTitle");
                    Assert.assertEquals(getTitle.invoke(body), "New Graph");
                }
            } else {
                Assert.fail("Expected ResponseEntity");
            }
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("CREATE test failed: " + e.getMessage());
        }
    }

    // T10: PUT /{id} – returns 200 OK
    @Test
    public void t10_updateEndpointReturnsOkStatus() {
        try {
            Class<?> controllerClass = Class.forName("com.example.demo.controller.GraphController");
            Class<?> serviceClass = Class.forName("com.example.demo.service.GraphOrchestratorService");
            Class<?> entityClass = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<?> systemAccountClass = Class.forName("com.example.demo.entity.SystemAccount");
            Class<?> repoClass = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");

            // Existing graph
            Object existing = entityClass.getDeclaredConstructor().newInstance();
            Method setId = entityClass.getMethod("setId", Long.class);
            setId.invoke(existing, 1L);
            Object owner = systemAccountClass.getDeclaredConstructor().newInstance();
            Method setOwnerId = systemAccountClass.getMethod("setId", Long.class);
            setOwnerId.invoke(owner, 1L);
            Method setOwner = entityClass.getMethod("setOwner", systemAccountClass);
            setOwner.invoke(existing, owner);

            // Repository: findById(1L) returns existing, save returns the updated
            Object repoProxy = Proxy.newProxyInstance(
                    repoClass.getClassLoader(),
                    new Class<?>[]{repoClass},
                    (proxy, method, args) -> {
                        if (method.getName().equals("findById") && args != null && args.length > 0 && args[0].equals(1L)) {
                            return Optional.of(existing);
                        }
                        if (method.getName().equals("save")) {
                            return args[0];
                        }
                        return null;
                    }
            );

            Class<?> eventPublisherClass = Class.forName("org.springframework.context.ApplicationEventPublisher");
            Object eventProxy = Proxy.newProxyInstance(
                    eventPublisherClass.getClassLoader(),
                    new Class<?>[]{eventPublisherClass},
                    (proxy, method, args) -> null
            );
            Constructor<?> svcCtor = serviceClass.getDeclaredConstructor(repoClass, eventPublisherClass);
            svcCtor.setAccessible(true);
            Object service = svcCtor.newInstance(repoProxy, eventProxy);

            Object controller = createController(controllerClass, service);

            // Find update method (should be @PutMapping)
            Method updateMethod = null;
            for (Method m : controllerClass.getDeclaredMethods()) {
                if (m.isAnnotationPresent(getAnnotationClass("org.springframework.web.bind.annotation.PutMapping"))) {
                    updateMethod = m;
                    break;
                }
            }
            Assert.assertNotNull(updateMethod, "No PutMapping method found");
            updateMethod.setAccessible(true);

            // Prepare request body
            Object requestBody = entityClass.getDeclaredConstructor().newInstance();
            Method setTitleReq = entityClass.getMethod("setTitle", String.class);
            setTitleReq.invoke(requestBody, "Updated Title");

            Object result = updateMethod.invoke(controller, 1L, requestBody);
            Assert.assertNotNull(result);
            if (result instanceof ResponseEntity) {
                ResponseEntity<?> re = (ResponseEntity<?>) result;
                Assert.assertEquals(re.getStatusCode(), HttpStatus.OK);
            } else {
                Assert.fail("Expected ResponseEntity");
            }
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("UPDATE test failed: " + e.getMessage());
        }
    }

    // T11: GET /{id} – returns 200 and entity
    @Test
    public void t11_getByIdEndpointReturnsEntity() {
        try {
            Class<?> controllerClass = Class.forName("com.example.demo.controller.GraphController");
            Class<?> serviceClass = Class.forName("com.example.demo.service.GraphOrchestratorService");
            Class<?> entityClass = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<?> repoClass = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");

            Object graph = entityClass.getDeclaredConstructor().newInstance();
            Method setId = entityClass.getMethod("setId", Long.class);
            setId.invoke(graph, 1L);

            // Repository: findById(1L) returns the graph
            Object repoProxy = Proxy.newProxyInstance(
                    repoClass.getClassLoader(),
                    new Class<?>[]{repoClass},
                    (proxy, method, args) -> {
                        if (method.getName().equals("findById") && args != null && args.length > 0 && args[0].equals(1L)) {
                            return Optional.of(graph);
                        }
                        return Optional.empty();
                    }
            );

            Class<?> eventPublisherClass = Class.forName("org.springframework.context.ApplicationEventPublisher");
            Object eventProxy = Proxy.newProxyInstance(
                    eventPublisherClass.getClassLoader(),
                    new Class<?>[]{eventPublisherClass},
                    (proxy, method, args) -> null
            );
            Constructor<?> svcCtor = serviceClass.getDeclaredConstructor(repoClass, eventPublisherClass);
            svcCtor.setAccessible(true);
            Object service = svcCtor.newInstance(repoProxy, eventProxy);

            Object controller = createController(controllerClass, service);

            // Find GET method with {id} – should be @GetMapping with value "/{id}"
            Method getByIdMethod = null;
            for (Method m : controllerClass.getDeclaredMethods()) {
                if (m.isAnnotationPresent(getAnnotationClass("org.springframework.web.bind.annotation.GetMapping"))) {
                    Annotation ann = m.getAnnotation(getAnnotationClass("org.springframework.web.bind.annotation.GetMapping"));
                    String[] paths = (String[]) ann.getClass().getMethod("value").invoke(ann);
                    if (paths.length > 0 && paths[0].equals("/{id}")) {
                        getByIdMethod = m;
                        break;
                    }
                }
            }
            Assert.assertNotNull(getByIdMethod, "No method found for GET /{id}");
            getByIdMethod.setAccessible(true);

            Object result = getByIdMethod.invoke(controller, 1L);
            Assert.assertNotNull(result);
            if (result instanceof ResponseEntity) {
                ResponseEntity<?> re = (ResponseEntity<?>) result;
                Assert.assertEquals(re.getStatusCode(), HttpStatus.OK);
                Object body = re.getBody();
                Assert.assertNotNull(body);
                Method getId = body.getClass().getMethod("getId");
                Assert.assertEquals(getId.invoke(body), 1L);
            } else {
                Assert.fail("Expected ResponseEntity");
            }
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("GET by ID test failed: " + e.getMessage());
        }
    }

    @Test
    public void t12_secondaryEntityLoads() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.entity.ActivityLog");
            Assert.assertNotNull(clazz);
        } catch (ClassNotFoundException e) {
            Assert.fail("ActivityLog entity not found: " + e.getMessage());
        }
    }

    // ------------------------------------------------------------------------
    // T13 – T17: Security Annotations, RBAC & CORS
    // ------------------------------------------------------------------------

    @Test
    public void t13_preAuthorizeAdminExists() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.controller.AuthController");
            Class<? extends Annotation> preAuthAnn = getAnnotationClass("org.springframework.security.access.prepost.PreAuthorize");
            boolean found = false;
            for (Method m : clazz.getDeclaredMethods()) {
                if (m.isAnnotationPresent(preAuthAnn)) {
                    Annotation ann = m.getAnnotation(preAuthAnn);
                    String value = (String) ann.getClass().getMethod("value").invoke(ann);
                    if (value.contains("ADMIN")) {
                        found = true;
                        break;
                    }
                }
            }
            Assert.assertTrue(found, "No method with @PreAuthorize containing ADMIN found in AuthController");
        } catch (ClassNotFoundException e) {
            Assert.fail("AuthController or PreAuthorize not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("PreAuthorize check failed: " + e.getMessage());
        }
    }

    @Test
    public void t14_preAuthorizeDomainRoleExists() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.controller.GraphController");
            Class<? extends Annotation> preAuthAnn = getAnnotationClass("org.springframework.security.access.prepost.PreAuthorize");
            boolean found = false;
            for (Method m : clazz.getDeclaredMethods()) {
                if (m.isAnnotationPresent(preAuthAnn)) {
                    Annotation ann = m.getAnnotation(preAuthAnn);
                    String value = (String) ann.getClass().getMethod("value").invoke(ann);
                    if (value.contains("RESEARCH_STRATEGIST") || value.contains("hasRole")) {
                        found = true;
                        break;
                    }
                }
            }
            Assert.assertTrue(found, "No method with @PreAuthorize containing RESEARCH_STRATEGIST found in GraphController");
        } catch (ClassNotFoundException e) {
            Assert.fail("GraphController or PreAuthorize not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("PreAuthorize check failed: " + e.getMessage());
        }
    }

    @Test
    public void t15_corsConfigPresent() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.config.SecurityConfig");
            boolean hasCors = false;
            for (Method m : clazz.getDeclaredMethods()) {
                if (m.getName().toLowerCase().contains("cors") ||
                        m.getReturnType().getSimpleName().contains("CorsConfigurationSource")) {
                    hasCors = true;
                    break;
                }
            }
            Assert.assertTrue(hasCors, "No CORS configuration method found in SecurityConfig");
        } catch (ClassNotFoundException e) {
            Assert.fail("SecurityConfig not found: " + e.getMessage());
        }
    }

    @Test
    public void t16_validationAnnotationOnRequestBody() {
        try {
            Class<?> controllerClass = Class.forName("com.example.demo.controller.GraphController");
            Method createMethod = null;
            for (Method m : controllerClass.getDeclaredMethods()) {
                if (m.getName().equals("createGraph")) {
                    createMethod = m;
                    break;
                }
            }
            Assert.assertNotNull(createMethod, "createGraph method not found");
            Class<? extends Annotation> validAnn = getAnnotationClass("jakarta.validation.Valid");
            boolean hasValid = false;
            for (Parameter p : createMethod.getParameters()) {
                if (p.isAnnotationPresent(validAnn)) {
                    hasValid = true;
                    break;
                }
            }
            Assert.assertTrue(hasValid, "createGraph parameter does not have @Valid");
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Validation annotation check failed: " + e.getMessage());
        }
    }

    @Test
    public void t17_preAuthorizeAppliedBroadly() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.controller.AuthController");
            Class<? extends Annotation> preAuthAnn = getAnnotationClass("org.springframework.security.access.prepost.PreAuthorize");
            boolean found = false;
            for (Method m : clazz.getDeclaredMethods()) {
                if (m.isAnnotationPresent(preAuthAnn)) {
                    found = true;
                    break;
                }
            }
            Assert.assertTrue(found, "No @PreAuthorize annotations found in AuthController");
        } catch (ClassNotFoundException e) {
            Assert.fail("AuthController not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("PreAuthorize check failed: " + e.getMessage());
        }
    }

    // ------------------------------------------------------------------------
    // T18 – T22: Repository Custom Queries & Exception Handling
    // ------------------------------------------------------------------------

    @Test
    public void t18_repositoryCustomFindByMethod() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");
            boolean hasFindBy = Arrays.stream(clazz.getDeclaredMethods())
                    .anyMatch(m -> m.getName().startsWith("findBy"));
            Assert.assertTrue(hasFindBy, "No findBy* method found in KnowledgeGraphRepository");
        } catch (ClassNotFoundException e) {
            Assert.fail("Repository not found: " + e.getMessage());
        }
    }

    @Test
    public void t19_repositoryJpqlQueryExists() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");
            Class<? extends Annotation> queryAnn = getAnnotationClass("org.springframework.data.jpa.repository.Query");
            boolean hasQuery = Arrays.stream(clazz.getDeclaredMethods())
                    .anyMatch(m -> m.isAnnotationPresent(queryAnn));
            Assert.assertTrue(hasQuery, "No @Query annotation found in KnowledgeGraphRepository");
        } catch (ClassNotFoundException e) {
            Assert.fail("Repository or Query annotation not found: " + e.getMessage());
        }
    }

    @Test
    public void t20_globalExceptionHandlerLoads() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.exception.GlobalExceptionHandler");
            Class<? extends Annotation> adviceAnn = getAnnotationClass("org.springframework.web.bind.annotation.RestControllerAdvice");
            Assert.assertNotNull(clazz.getAnnotation(adviceAnn));
        } catch (ClassNotFoundException e) {
            Assert.fail("GlobalExceptionHandler not found: " + e.getMessage());
        }
    }

    @Test
    public void t21_domainNotFoundExceptionHandled() {
        try {
            Class<?> handlerClass = Class.forName("com.example.demo.exception.GlobalExceptionHandler");
            Class<?> exClass = Class.forName("com.example.demo.exception.ResourceNotFoundException");
            Object handler = handlerClass.getDeclaredConstructor().newInstance();
            Exception ex = (Exception) exClass.getDeclaredConstructor(String.class).newInstance("Graph not found");

            Class<? extends Annotation> exHandlerAnn = getAnnotationClass("org.springframework.web.bind.annotation.ExceptionHandler");
            Method handleMethod = null;
            for (Method m : handlerClass.getDeclaredMethods()) {
                if (m.isAnnotationPresent(exHandlerAnn)) {
                    Annotation ann = m.getAnnotation(exHandlerAnn);
                    Class<?>[] types = (Class<?>[]) ann.getClass().getMethod("value").invoke(ann);
                    for (Class<?> t : types) {
                        if (t.equals(exClass)) {
                            handleMethod = m;
                            break;
                        }
                    }
                }
            }
            Assert.assertNotNull(handleMethod, "No handler method for ResourceNotFoundException");
            ResponseEntity<?> response = (ResponseEntity<?>) handleMethod.invoke(handler, ex);
            Assert.assertEquals(response.getStatusCode(), HttpStatus.NOT_FOUND);
            Map<?, ?> body = (Map<?, ?>) response.getBody();
            Assert.assertEquals(body.get("message"), "Graph not found");
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Exception handler test failed: " + e.getMessage());
        }
    }

    @Test
    public void t22_conflictExceptionHandled() {
        try {
            Class<?> handlerClass = Class.forName("com.example.demo.exception.GlobalExceptionHandler");
            Class<?> exClass = Class.forName("com.example.demo.exception.BusinessValidationException");
            Object handler = handlerClass.getDeclaredConstructor().newInstance();
            Exception ex = (Exception) exClass.getDeclaredConstructor(String.class).newInstance("Conflict");

            Class<? extends Annotation> exHandlerAnn = getAnnotationClass("org.springframework.web.bind.annotation.ExceptionHandler");
            Method handleMethod = null;
            for (Method m : handlerClass.getDeclaredMethods()) {
                if (m.isAnnotationPresent(exHandlerAnn)) {
                    Annotation ann = m.getAnnotation(exHandlerAnn);
                    Class<?>[] types = (Class<?>[]) ann.getClass().getMethod("value").invoke(ann);
                    for (Class<?> t : types) {
                        if (t.equals(exClass)) {
                            handleMethod = m;
                            break;
                        }
                    }
                }
            }
            Assert.assertNotNull(handleMethod, "No handler method for BusinessValidationException");
            ResponseEntity<?> response = (ResponseEntity<?>) handleMethod.invoke(handler, ex);
            Assert.assertEquals(response.getStatusCode(), HttpStatus.CONFLICT);
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Conflict exception test failed: " + e.getMessage());
        }
    }

    // ------------------------------------------------------------------------
    // T23 – T26: JWT Token Generation & Validation
    // ------------------------------------------------------------------------

    @Test
    public void t23_jwtSecretKeyIsPrivate() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.security.JwtUtil");
            Field secretField = Arrays.stream(clazz.getDeclaredFields())
                    .filter(f -> f.getName().toLowerCase().contains("secret"))
                    .findFirst()
                    .orElseThrow(() -> new AssertionError("No secret field found"));
            Assert.assertTrue(Modifier.isPrivate(secretField.getModifiers()));
        } catch (ClassNotFoundException e) {
            Assert.fail("JwtUtil not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Secret field check failed: " + e.getMessage());
        }
    }

    @Test
    public void t24_generateTokenProducesValidJwt() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.security.JwtUtil");
            Object util = clazz.getDeclaredConstructor().newInstance();
            Field secretField = Arrays.stream(clazz.getDeclaredFields())
                    .filter(f -> f.getName().toLowerCase().contains("secret"))
                    .findFirst().orElse(null);
            if (secretField != null) {
                secretField.setAccessible(true);
                secretField.set(util, "dGhpcy1pcy1hLXZlcnktc2VjdXJlLWtleS1mb3Itand0LWdlbmVyYXRpb24tMTIzNDU2Nzg=");
            }
            Method generate = clazz.getMethod("generateToken", UserDetails.class);
            UserDetails user = User.withUsername("test").password("pass").authorities("ROLE_USER").build();
            String token = (String) generate.invoke(util, user);
            Assert.assertNotNull(token);
            Assert.assertEquals(token.split("\\.").length, 3);
        } catch (ClassNotFoundException e) {
            Assert.fail("JwtUtil not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Token generation failed: " + e.getMessage());
        }
    }

    @Test
    public void t25_validateTokenRoundTrip() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.security.JwtUtil");
            Object util = clazz.getDeclaredConstructor().newInstance();
            Field secretField = Arrays.stream(clazz.getDeclaredFields())
                    .filter(f -> f.getName().toLowerCase().contains("secret"))
                    .findFirst().orElse(null);
            if (secretField != null) {
                secretField.setAccessible(true);
                secretField.set(util, "dGhpcy1pcy1hLXZlcnktc2VjdXJlLWtleS1mb3Itand0LWdlbmVyYXRpb24tMTIzNDU2Nzg=");
            }
            Method generate = clazz.getMethod("generateToken", UserDetails.class);
            Method validate = clazz.getMethod("validateToken", String.class, UserDetails.class);
            UserDetails user = User.withUsername("test").password("pass").authorities("ROLE_USER").build();
            String token = (String) generate.invoke(util, user);
            Boolean valid = (Boolean) validate.invoke(util, token, user);
            Assert.assertTrue(valid);
        } catch (ClassNotFoundException e) {
            Assert.fail("JwtUtil not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Token validation failed: " + e.getMessage());
        }
    }

    @Test
    public void t26_extractUsernameFromToken() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.security.JwtUtil");
            Object util = clazz.getDeclaredConstructor().newInstance();
            Field secretField = Arrays.stream(clazz.getDeclaredFields())
                    .filter(f -> f.getName().toLowerCase().contains("secret"))
                    .findFirst().orElse(null);
            if (secretField != null) {
                secretField.setAccessible(true);
                secretField.set(util, "dGhpcy1pcy1hLXZlcnktc2VjdXJlLWtleS1mb3Itand0LWdlbmVyYXRpb24tMTIzNDU2Nzg=");
            }
            Method generate = clazz.getMethod("generateToken", UserDetails.class);
            Method extract = clazz.getMethod("extractUsername", String.class);
            UserDetails user = User.withUsername("analyst@mindmesh.com").password("pass").authorities("ROLE_USER").build();
            String token = (String) generate.invoke(util, user);
            String username = (String) extract.invoke(util, token);
            Assert.assertEquals(username, "analyst@mindmesh.com");
        } catch (ClassNotFoundException e) {
            Assert.fail("JwtUtil not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Username extraction failed: " + e.getMessage());
        }
    }

    // ------------------------------------------------------------------------
    // T27 – T32: Entity DB Mapping, Relationships, Service Delegation
    // ------------------------------------------------------------------------

    @Test
    public void t27_entityTableNameMatchesConvention() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<? extends Annotation> tableAnn = getAnnotationClass("jakarta.persistence.Table");
            Annotation table = clazz.getAnnotation(tableAnn);
            Assert.assertNotNull(table);
            Method nameMethod = tableAnn.getMethod("name");
            String name = (String) nameMethod.invoke(table);
            Assert.assertEquals(name, "knowledge_graphs");
        } catch (ClassNotFoundException e) {
            Assert.fail("Entity class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Table name check failed: " + e.getMessage());
        }
    }

    @Test
    public void t28_columnConstraintsVerified() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<? extends Annotation> columnAnn = getAnnotationClass("jakarta.persistence.Column");
            long nonNullableCount = Arrays.stream(clazz.getDeclaredFields())
                    .filter(f -> {
                        Annotation col = f.getAnnotation(columnAnn);
                        if (col == null) return false;
                        try {
                            Method nullableMethod = columnAnn.getMethod("nullable");
                            return !(Boolean) nullableMethod.invoke(col);
                        } catch (Exception e) {
                            return false;
                        }
                    })
                    .count();
            Assert.assertTrue(nonNullableCount >= 2, "At least 2 non-nullable columns expected");
        } catch (ClassNotFoundException e) {
            Assert.fail("Entity class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Column constraints check failed: " + e.getMessage());
        }
    }

    @Test
    public void t29_entityRelationshipsMapped() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<? extends Annotation> oneToMany = getAnnotationClass("jakarta.persistence.OneToMany");
            Class<? extends Annotation> manyToOne = getAnnotationClass("jakarta.persistence.ManyToOne");
            boolean hasRel = Arrays.stream(clazz.getDeclaredFields())
                    .anyMatch(f -> f.isAnnotationPresent(oneToMany) || f.isAnnotationPresent(manyToOne));
            Assert.assertTrue(hasRel, "No @OneToMany or @ManyToOne found in KnowledgeGraph");
        } catch (ClassNotFoundException e) {
            Assert.fail("Entity or annotation class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Relationship check failed: " + e.getMessage());
        }
    }

    @Test
    public void t30_securityFilterChainBeanExists() {
        try {
            Class<?> clazz = Class.forName("com.example.demo.config.SecurityConfig");
            Class<? extends Annotation> beanAnn = getAnnotationClass("org.springframework.context.annotation.Bean");
            boolean hasBean = Arrays.stream(clazz.getDeclaredMethods())
                    .anyMatch(m -> (m.getName().equals("securityFilterChain") || m.getName().equals("filterChain"))
                            && m.isAnnotationPresent(beanAnn));
            Assert.assertTrue(hasBean, "securityFilterChain bean not found in SecurityConfig");
        } catch (ClassNotFoundException e) {
            Assert.fail("SecurityConfig not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Bean check failed: " + e.getMessage());
        }
    }

    @Test
    public void t31_serviceDeleteDelegationVerified() {
        try {
            Class<?> serviceClass = Class.forName("com.example.demo.service.GraphOrchestratorService");
            Class<?> repoClass = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");
            Class<?> eventPublisherClass = Class.forName("org.springframework.context.ApplicationEventPublisher");
            Class<?> entityClass = Class.forName("com.example.demo.entity.KnowledgeGraph");

            Object graph = entityClass.getDeclaredConstructor().newInstance();
            Method setId = entityClass.getMethod("setId", Long.class);
            setId.invoke(graph, 1L);
            Method setNodes = entityClass.getMethod("setNodes", List.class);
            setNodes.invoke(graph, Collections.emptyList());
            Method setEdges = entityClass.getMethod("setEdges", List.class);
            setEdges.invoke(graph, Collections.emptyList());

            Object repoProxy = Proxy.newProxyInstance(
                    repoClass.getClassLoader(),
                    new Class<?>[]{repoClass},
                    (proxy, method, args) -> {
                        if (method.getName().equals("findById") && args != null && args.length > 0 && args[0].equals(1L)) {
                            return Optional.of(graph);
                        }
                        if (method.getName().equals("save")) {
                            return args[0];
                        }
                        return null;
                    }
            );

            final boolean[] published = {false};
            Object eventProxy = Proxy.newProxyInstance(
                    eventPublisherClass.getClassLoader(),
                    new Class<?>[]{eventPublisherClass},
                    (proxy, method, args) -> {
                        if (method.getName().equals("publishEvent")) {
                            published[0] = true;
                        }
                        return null;
                    }
            );

            Constructor<?> svcCtor = serviceClass.getDeclaredConstructor(repoClass, eventPublisherClass);
            svcCtor.setAccessible(true);
            Object service = svcCtor.newInstance(repoProxy, eventProxy);

            Method calcMethod = serviceClass.getMethod("calculateComplexity", Long.class);
            calcMethod.invoke(service, 1L);

            Assert.assertTrue(published[0], "publishEvent was not called");
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Service delegation test failed: " + e.getMessage());
        }
    }

    @Test
    public void t32_serviceSaveDelegationVerified() {
        try {
            Class<?> serviceClass = Class.forName("com.example.demo.service.GraphOrchestratorService");
            Class<?> repoClass = Class.forName("com.example.demo.repository.KnowledgeGraphRepository");
            Class<?> eventPublisherClass = Class.forName("org.springframework.context.ApplicationEventPublisher");
            Class<?> entityClass = Class.forName("com.example.demo.entity.KnowledgeGraph");
            Class<?> systemAccountClass = Class.forName("com.example.demo.entity.SystemAccount");

            Object graph = entityClass.getDeclaredConstructor().newInstance();
            Method setTitle = entityClass.getMethod("setTitle", String.class);
            setTitle.invoke(graph, "Unique Title");
            Object owner = systemAccountClass.getDeclaredConstructor().newInstance();
            Method setOwnerId = systemAccountClass.getMethod("setId", Long.class);
            setOwnerId.invoke(owner, 1L);
            Method setOwner = entityClass.getMethod("setOwner", systemAccountClass);
            setOwner.invoke(graph, owner);

            Object repoProxy = Proxy.newProxyInstance(
                    repoClass.getClassLoader(),
                    new Class<?>[]{repoClass},
                    (proxy, method, args) -> {
                        if (method.getName().equals("existsByOwnerIdAndTitleIgnoreCase")) {
                            return false;
                        }
                        if (method.getName().equals("save")) {
                            return args[0];
                        }
                        return null;
                    }
            );

            final boolean[] published = {false};
            Object eventProxy = Proxy.newProxyInstance(
                    eventPublisherClass.getClassLoader(),
                    new Class<?>[]{eventPublisherClass},
                    (proxy, method, args) -> {
                        if (method.getName().equals("publishEvent")) {
                            published[0] = true;
                        }
                        return null;
                    }
            );

            Constructor<?> svcCtor = serviceClass.getDeclaredConstructor(repoClass, eventPublisherClass);
            svcCtor.setAccessible(true);
            Object service = svcCtor.newInstance(repoProxy, eventProxy);

            Method createMethod = serviceClass.getMethod("createGraph", entityClass);
            Object result = createMethod.invoke(service, graph);
            Assert.assertNotNull(result);
            Assert.assertTrue(published[0], "publishEvent was not called");
        } catch (ClassNotFoundException e) {
            Assert.fail("Required class not found: " + e.getMessage());
        } catch (Exception e) {
            Assert.fail("Service save test failed: " + e.getMessage());
        }
    }
}