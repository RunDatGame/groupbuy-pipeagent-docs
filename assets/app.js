(function () {
  window.COURSE_STAGES = [
    {
      id: 'all',
      shortName: '全部 8 阶段',
      name: '全部 8 个统一演进阶段（34 篇融合）',
      problem: '按真实 Java 后端项目从 0 到 1 的需求演进推进，开发用到什么技术，紧挨着就地学原理与面试八股。'
    },
    {
      id: 'u0',
      shortName: 'Stage 0 · 起步与地基',
      name: 'Stage 0 · 开工准备：看懂正规项目演进 + 环境搭建 + Java 最小地基',
      problem: '刚接触后端开发，一个正规的 Java 项目到底怎么从 0 长大？开发机怎么配？Java 语法和集合底层要打哪些底？'
    },
    {
      id: 'u1',
      shortName: 'Stage 1 · MVP 闭环',
      name: 'Stage 1 · 先打通最小业务闭环（MVP）：Web 接口 + 建表 CRUD + 统一规范',
      problem: '写任何后端项目的第一步都是先跑通“前端发 HTTP → 后端写业务 → MySQL 读写 → 统一返 JSON 与异常日志”，不急着堆中间件！'
    },
    {
      id: 'u2',
      shortName: 'Stage 2 · 登录鉴权',
      name: 'Stage 2 · 需求演进①：用户登录、多角色权限控制与 Spring 底层内核',
      problem: '接口裸奔谁都能改别人订单怎么办？正规项目怎么用 JWT + Spring Security 做登录鉴权，以及 Spring 自动装配/事务怎么避坑？'
    },
    {
      id: 'u3',
      shortName: 'Stage 3 · 规则与缓存',
      name: 'Stage 3 · 需求演进②：复杂业务解耦（设计模式）+ Redis 缓存扛高并发读',
      problem: '促销规则天天变写出一堆 if/else 怎么破？大促 10 万人同时刷页面把 MySQL 打崩怎么用 Redis 三防与位图扛住？'
    },
    {
      id: 'u4',
      shortName: 'Stage 4 · 防超卖并发',
      name: 'Stage 4 · 需求演进③：高并发下单防超卖、防重复提交与并发事务内核',
      problem: '1000 人同时抢 100 份库存为什么普通代码会卖成负数？怎么从 MySQL 事务行锁/MVCC 演进到 Redis+Lua 与 Java 并发控制？'
    },
    {
      id: 'u5',
      shortName: 'Stage 5 · 异步消息',
      name: 'Stage 5 · 需求演进④：支付回调、消息队列异步解耦与分布式最终一致',
      problem: '用户付完钱要发券、发短信、记统计，同步做接口超时、异步发 MQ 又怕断电丢消息怎么办？掌握 RabbitMQ + Outbox 工业级标准解法！'
    },
    {
      id: 'u6',
      shortName: 'Stage 6 · 资金与履约',
      name: 'Stage 6 · 需求演进⑤：真实电商复杂履约——核销、部分退款、反核销与资金对账',
      problem: '100 元买 3 张券核销 1 张退 2 张怎么算钱不差 1 分？店员扫错码怎么撤回？怎么设计不可变分账账本与日结双边对账？'
    },
    {
      id: 'u7',
      shortName: 'Stage 7 · 工程化与上线',
      name: 'Stage 7 · 大项目工程化演进：多模块重构、Docker 编排、限流监控、线上排障与 AI',
      problem: '代码长到几万行怎么拆多模块防腐化？怎么用 Docker/Flyway 交付、用 Nacos/Sentinel 保命、用 Linux 排障并接入 Spring AI？'
    }
  ];

  window.COURSE_CHAPTERS = [
    // ==================== Stage 0：开工准备与 Java/计算机最小地基 ====================
    {
      id: 'p00-roadmap',
      stage: 'u0',
      kind: 'guide',
      file: 'p00-roadmap-architecture.html',
      num: '01',
      badge: 'Stage 0 · 演进总纲',
      badgeClass: 'purple',
      title: '正规 Java 后端项目怎么从 0 演进到高并发？8 阶段开发流程与知识地图',
      desc: '打破“第一天就写 7 模块和全套中间件”的误区！讲透业界 90% 项目如何从单模块 CRUD MVP 一步步按需求演进出鉴权、Redis、防超卖、MQ、资金账本与多模块重构。',
      projectTag: '需求驱动全局观 · 通用三层 vs 团购项目 7 模块对照',
      keywords: '路线图 演进 从0到1 开发流程 mvp 三层架构 ddd cola 为什么写代码 需求驱动 项目结构 目录'
    },
    {
      id: 'p01b-env',
      stage: 'u0',
      kind: 'guide',
      file: 'p01b-env-setup.html',
      num: '02',
      badge: 'Stage 0 · 环境搭建',
      badgeClass: 'purple',
      title: '零基础开发机一次配齐：JDK 21、Maven、Git、IDEA 与 Docker 底层原理',
      desc: '先讲清 JDK/JRE/JVM、环境变量、Maven 镜像、Git 版本控制与 Docker 容器底层原理，再一步步配好开发机并读懂 .gitignore 与 mvnw。',
      projectTag: 'Day 0 工具链扫盲 + 5 道工具链基础八股',
      keywords: 'jdk21 jvm jre java_home idea sdk mvnw settings.xml 阿里云镜像 gitignore git docker'
    },
    {
      id: '00a-java-base',
      stage: 'u0',
      kind: 'deep',
      file: '00a-java-oop-core.html',
      num: '基01',
      badge: 'Stage 0 · 随堂基础',
      badgeClass: 'green',
      title: 'Java 核心与现代语法全解：面向对象、BigDecimal、反射代理与 Java 21',
      desc: '随堂夯实 Java 地基：Integer 缓存、String 常量池、BigDecimal 金额铁律、IO 流、LocalDateTime、JDK vs CGLIB 动态代理、泛型与 Record。',
      projectTag: '写代码前必备语言地基 · 含 7 道高频八股',
      keywords: 'java 基础 oop 面向对象 integer 位运算 string bigdecimal io localdatetime 反射 动态代理 泛型 record'
    },
    {
      id: '00b-collections',
      stage: 'u0',
      kind: 'deep',
      file: '00b-java-collections-jvm.html',
      num: '基02',
      badge: 'Stage 0 · 随堂基础',
      badgeClass: 'green',
      title: 'Java 集合框架底层源码全解：HashMap 扩容红黑树与 ConcurrentHashMap',
      desc: '日常写业务用得最多的容器：ArrayList 扩容、Fail-Fast 安全删除、HashMap 1.7/1.8 拆链与红黑树、ConcurrentHashMap 并发安全与阻塞队列。',
      projectTag: '一面高频王者 · List / Map / Set 底层源码',
      keywords: '集合 arraylist hashmap 1.7 1.8 红黑树 扩容 concurrenthashmap blockingqueue fail-fast'
    },
    {
      id: '00h-coa',
      stage: 'u0',
      kind: 'deep',
      file: '00h-cs-coa-architecture.html',
      num: '基03',
      badge: 'Stage 0 · 计组基石',
      badgeClass: 'green',
      title: '计算机组成原理：为什么 0.1+0.2!=0.3、CPU 缓存、MESI 伪共享与 DMA',
      desc: '从硬件根源理解后端编程铁律：补码与 IEEE754 浮点精度坑（金额为何禁 double）、L1~L3 缓存行与伪共享、内存屏障与零拷贝 DMA。',
      projectTag: '理解金额精度与并发可见性的硬件根源',
      keywords: '计算机组成原理 补码 ieee754 局部性原理 缓存行 mesi 伪共享 内存屏障 dma'
    },
    {
      id: '00g-dsa',
      stage: 'u0',
      kind: 'deep',
      file: '00g-dsa-leetcode-hot.html',
      num: '基04',
      badge: 'Stage 0 · 算法基石',
      badgeClass: 'green',
      title: '数据结构与校招高频算法全模板：排序、手写 LRU、并查集与 Hot 12 代码',
      desc: '手写 O(1) LRU Cache（理解缓存淘汰底层）、堆/单调栈/Trie/并查集、三大排序与校招最高频 12 道算法母题完整 Java 模板。',
      projectTag: '缓存淘汰算法 + 面试手撕代码模板',
      keywords: '数据结构 算法 leetcode lru lfu 快排 归并 堆排序 topk 并查集 trie 动态规划'
    },

    // ==================== Stage 1：跑通最小业务闭环（MVP） ====================
    {
      id: 'p04-first-api',
      stage: 'u1',
      kind: 'guide',
      file: 'p04-first-api-traceid.html',
      num: '03',
      badge: 'Stage 1 · 第一个接口',
      badgeClass: 'purple',
      title: '写通第一个 Web 接口：HTTP/JSON 扫盲、分层调用、Spring IoC 与断点调试',
      desc: '零基础先懂 HTTP/URL/端口/JSON 与 8 个 Java 基础语法，动手跑通 /ping 与 /info、用 IDEA 红点 F7 单步跟踪请求，吃透 DispatcherServlet 与构造器注入。',
      projectTag: '打通客户端 → Controller → Service → JSON 闭环',
      keywords: 'http json url 端口 controller service 构造器注入 autowired spring ioc dispatcherservlet debug 断点'
    },
    {
      id: 'p03-types',
      stage: 'u1',
      kind: 'guide',
      file: 'p03-common-types.html',
      num: '04',
      badge: 'Stage 1 · 统一契约',
      badgeClass: 'purple',
      title: '为什么正规项目都要统一返回格式？Response 泛型信封、错误码与业务异常设计',
      desc: '从“前端对接 50 个接口格式五花八门”的痛点出发，学会用泛型 Response<T>、分段错误码枚举、无堆栈开销业务异常与安全日志清洗，附对照源码。',
      projectTag: '前后端联调基石 · Response / ResponseCode / AppException',
      keywords: '统一返回 response 泛型 record 错误码 enum 业务异常 appexception fillinstacktrace logs'
    },
    {
      id: 'p04b-trace-ex',
      stage: 'u1',
      kind: 'guide',
      file: 'p04b-traceid-logging-exception.html',
      num: '05',
      badge: 'Stage 1 · 异常与日志',
      badgeClass: 'purple',
      title: '报错不吐 500 乱码 + 多请求怎么查日志？全局异常处理、TraceId 与接口测试',
      desc: '解决线上排错三大痛点：@RestControllerAdvice 统一翻译异常、Filter + MDC 串联单次请求全链路日志、Logback 分级滚动落盘与 MockMvc 自动测试。',
      projectTag: '生产可排查底线 · TraceIdFilter / GlobalExceptionHandler',
      keywords: '全局异常 restcontrolleradvice traceid filter mdc threadlocal logback mockmvc'
    },
    {
      id: '00e-network',
      stage: 'u1',
      kind: 'deep',
      file: '00e-cs-network.html',
      num: '理01',
      badge: 'Stage 1 · 随堂计网',
      badgeClass: '',
      title: '计算机网络深度通关：URL 全过程、TCP 三握四挥、HTTP 1~3 与 HTTPS',
      desc: '刚写完第一个 HTTP 接口，趁热打铁搞懂浏览器回车后 DNS/TCP/TLS/HTTP 报文到底经历了什么，覆盖 TIME_WAIT/CLOSE_WAIT 与拥塞控制八股。',
      projectTag: '写 Web 接口必备网络底层 · 含 6 道计网八股',
      keywords: '计算机网络 tcp udp dns 三次握手 四次挥手 time_wait close_wait 拥塞控制 http https tls'
    },
    {
      id: '00c-web-http',
      stage: 'u1',
      kind: 'deep',
      file: '00c-web-http-mvc.html',
      num: '理02',
      badge: 'Stage 1 · 随堂 MVC',
      badgeClass: '',
      title: 'Java Web、Spring MVC 全流程与安全基础：DispatcherServlet 到 CORS/XSS',
      desc: '彻底打通 Web 层底层：DispatcherServlet 9 步链路、Filter/Interceptor/AOP 执行顺序、前后端分离 CORS 跨域原理、Cookie/Session 与 XSS/CSRF 防护。',
      projectTag: 'Spring MVC 原理与 Web 常见踩坑全解',
      keywords: 'web spring mvc dispatcherservlet filter interceptor aop cors cookie session xss csrf'
    },
    {
      id: '02a-mysql-sql',
      stage: 'u1',
      kind: 'deep',
      file: '02a-mysql-sql-foundations.html',
      num: '理03',
      badge: 'Stage 1 · 随堂建表SQL',
      badgeClass: '',
      title: '数据库设计与 MySQL 8 零基础全能手册：范式/反范式、字段选型与完整 SQL',
      desc: '写业务表前必看：1NF~3NF 与为什么电商订单要故意反范式存快照、为什么禁物理外键、DECIMAL/utf8mb4 选型、完整 DDL/DML/JOIN 与窗口函数！',
      projectTag: '建好业务第一张表的全套数据库规范',
      keywords: '数据库 范式 反范式 外键 decimal utf8mb4 ddl dml dql sql join having 窗口函数'
    },
    {
      id: '00d-mybatis',
      stage: 'u1',
      kind: 'deep',
      file: '00d-mybatis-data-access.html',
      num: '理04',
      badge: 'Stage 1 · 随堂持久层',
      badgeClass: '',
      title: '从 JDBC、HikariCP 到 MyBatis-Plus 底层：动态 SQL、#{}防注入与 N+1',
      desc: 'Java 代码怎么安全高效读写 MySQL？讲透 JDBC 连接池 HikariCP、MyBatis 动态代理 MapperProxy、#{} vs ${} 原理、避免 N+1 查询与为什么禁用一二级缓存。',
      projectTag: 'Java 操作 MySQL 数据库核心原理',
      keywords: 'jdbc hikaricp mybatis mybatis-plus mapperproxy #{} ${} sql注入 动态sql n+1 缓存'
    },

    // ==================== Stage 2：登录鉴权与 Spring 核心内核 ====================
    {
      id: '05-spring',
      stage: 'u2',
      kind: 'deep',
      file: '05-spring-security-ddd.html',
      num: '理05',
      badge: 'Stage 2 · Spring与鉴权',
      badgeClass: '',
      title: 'Spring Boot 3 自动装配、Bean 生命周期、三级缓存、事务 7 失效与 Security JWT',
      desc: '业务需要登录鉴权与数据库事务时必懂的全部核心原理：JWT 无状态认证过滤链、@Transactional 7 大失效场景复现、Bean 9 步生命周期与三级缓存解决循环依赖。',
      projectTag: '登录安全 + 事务避坑 + Spring 全家桶核心八股',
      keywords: 'spring boot 自动装配 starter bean生命周期 三级缓存 循环依赖 事务 传播 失效 security jwt'
    },

    // ==================== Stage 3：复杂业务解耦与 Redis 缓存读优化 ====================
    {
      id: 'p10-m2-trial',
      stage: 'u3',
      kind: 'guide',
      file: 'p10-m2-trial-chain-domain.html',
      num: '06',
      badge: 'Stage 3 · 责任链解耦',
      badgeClass: 'purple',
      title: '多条件校验告别 if/else 地狱：责任链模式、按 I/O 成本排序短路与入口限流',
      desc: '需求痛点：一个下单前校验要查时间、人群、限购、库存，堆在一起没法改！学习业界通用的责任链模式 + 内存便宜校验前置短路，对照团购试算主干实现。',
      projectTag: '复杂业务校验解耦 · 责任链 + 聚合快照 + Sentinel',
      keywords: '责任链 校验解耦 if else 聚合快照 order 成本排序 短路 sentinel 限流 试算'
    },
    {
      id: 'p11-m2-aviator',
      stage: 'u3',
      kind: 'guide',
      file: 'p11-m2-discount-aviator-m8.html',
      num: '07',
      badge: 'Stage 3 · 策略与规则引擎',
      badgeClass: 'purple',
      title: '营销折扣天天变不想天天改代码发版？模板+策略工厂与 Aviator 规则引擎沙箱',
      desc: '需求痛点：老板一会儿要直减、一会儿要打折/满减/阶梯价！学习策略模式 + EnumMap 工厂 + Aviator 表达式热更与防 RCE 沙箱，新规则零发版上线。',
      projectTag: '高扩展业务设计 · 策略工厂 + Aviator 沙箱防坑',
      keywords: '策略模式 模板方法 工厂模式 enummap aviator 规则引擎 沙箱 rce cached 满减 折扣'
    },
    {
      id: 'p12-m2-cache',
      stage: 'u3',
      kind: 'guide',
      file: 'p12-m2-cache-three-guards-bitmap.html',
      num: '08',
      badge: 'Stage 3 · Redis 读缓存',
      badgeClass: 'purple',
      title: '大促 10 万并发刷详情页打垮 MySQL？Redis 缓存三防、人群位图分片与断连降级',
      desc: '需求痛点：热门活动页面 QPS 暴涨直接击穿数据库！一步步演进：Cache-Aside 旁路缓存 → 空值防穿透/单飞锁防击穿/随机 TTL 防雪崩 → 640MB 大位图分片压至 2MB。',
      projectTag: '高并发读优化 · 缓存三防 + 位图分片 + 故障降级',
      keywords: 'redis 缓存三防 穿透 击穿 雪崩 单飞锁 bitmap 位图分片 大key 降级 双写一致 aftercommit'
    },
    {
      id: '05b-patterns',
      stage: 'u3',
      kind: 'deep',
      file: '05b-design-patterns.html',
      num: '理06',
      badge: 'Stage 3 · 随堂设计模式',
      badgeClass: '',
      title: '设计模式与 SOLID 原则实战：单例、策略工厂、模板方法、责任链、代理与状态机',
      desc: '为什么老手代码改需求不伤筋动骨？结合真实业务代码讲清 SOLID 六原则及后端最常用的 8 大设计模式（拒绝背概念，全给真实落地场景）。',
      projectTag: '让业务代码具备高扩展性的核心武器',
      keywords: '设计模式 solid 单例 dcl 工厂 建造者 代理 装饰器 适配器 策略模式 责任链 状态机 模板方法'
    },
    {
      id: '01-redis',
      stage: 'u3',
      kind: 'deep',
      file: '01-redis-mastery.html',
      num: '理07',
      badge: 'Stage 3 · 随堂 Redis',
      badgeClass: '',
      title: 'Redis 全面通关指南：数据结构、IO 多路复用、Lua 脚本、分布式锁与高可用集群',
      desc: '加了 Redis 缓存就必须吃透的完整体系：5+3 数据结构、持久化 RDB/AOF、穿透击穿雪崩、Cache-Aside 一致性、Redisson 看门狗分布式锁与哨兵/Cluster 集群。',
      projectTag: '高并发缓存与分布式锁必考百科',
      keywords: 'redis 数据结构 io多路复用 bitmap lua redisson 分布式锁 看门狗 rdb aof 穿透 击穿 雪崩 集群'
    },
    {
      id: '10-middleware',
      stage: 'u3',
      kind: 'deep',
      file: '10-middleware-nginx-pgvector-aviator.html',
      num: '理08',
      badge: 'Stage 3 · 网关与扩展组件',
      badgeClass: '',
      title: '扩展中间件专题：Nginx 反向代理负载均衡、Aviator 沙箱与 PostgreSQL PgVector',
      desc: '流量入口 Nginx Master-Worker 架构与实战配置、Aviator 表达式编译缓存防 Metaspace OOM，以及现代后端常用的 PostgreSQL 向量混合检索。',
      projectTag: '反向代理 + 规则引擎 + 现代向量检索',
      keywords: 'nginx 反向代理 负载均衡 sse postgresql pgvector hnsw aviator 规则引擎 沙箱'
    },

    // ==================== Stage 4：高并发防超卖与数据库/并发内核 ====================
    {
      id: '02-mysql',
      stage: 'u4',
      kind: 'deep',
      file: '02-mysql-innodb-tx.html',
      num: '理09',
      badge: 'Stage 4 · InnoDB 内核',
      badgeClass: 'amber',
      title: 'MySQL 8 & InnoDB 内核精讲：B+ 树索引、EXPLAIN、MVCC、行锁/间隙锁与主从分表',
      desc: '高并发下单防超卖与慢 SQL 优化的根本底座：Redo/Undo/Binlog 两阶段提交、B+ 树 2000 万行计算、MVCC ReadView 与幻读、行锁/临键锁死锁排查与主从延迟解法。',
      projectTag: '防超卖行锁 CAS + 慢 SQL 优化核心八股',
      keywords: 'mysql innodb buffer pool redo undo binlog 2pc b+树 explain mvcc readview 幻读 间隙锁 临键锁 死锁 主从 分库分表'
    },
    {
      id: '04-java',
      stage: 'u4',
      kind: 'deep',
      file: '04-java-concurrent-jvm.html',
      num: '理10',
      badge: 'Stage 4 · 并发与 JVM',
      badgeClass: 'amber',
      title: 'Java 21 并发编程与 JVM 深度全解：锁升级、CAS/AQS、线程池、虚拟线程与 GC 调优',
      desc: '搞懂高并发多线程不出错：JMM 内存模型、synchronized 锁升级、CAS 与 AQS 原理、ThreadLocal 泄漏、线程池 7 大参数、JDK 21 虚拟线程，以及三色标记与 G1/ZGC 调优。',
      projectTag: '多线程防并发 Bug + JVM 内存调优核心八股',
      keywords: '并发 jvm volatile synchronized 锁升级 cas aqs reentrantlock threadlocal 虚拟线程 线程池 双亲委派 g1 zgc oom'
    },

    // ==================== Stage 5：支付回调、消息队列异步解耦与最终一致 ====================
    {
      id: '03-rabbitmq',
      stage: 'u5',
      kind: 'deep',
      file: '03-rabbitmq-outbox.html',
      num: '理11',
      badge: 'Stage 5 · MQ 与分布式事务',
      badgeClass: 'amber',
      title: 'RabbitMQ、三大 MQ 选型、本地消息表 Outbox 与分布式事务全解',
      desc: '支付后异步发券如何做到不丢、不重、不乱序？吃透 RabbitMQ Confirm/Return/死信延迟队列、三大 MQ 底层对比、Outbox+Inbox 幂等架构，以及 2PC/TCC/Saga 分布式事务。',
      projectTag: '异步解耦防丢单 + 分布式最终一致工业级方案',
      keywords: 'rabbitmq kafka rocketmq exchange dlx 延迟队列 confirm outbox inbox 幂等 积压 分布式事务 2pc tcc saga'
    },

    // ==================== Stage 6：真实商业复杂履约、退款与资金对账 ====================
    {
      id: '08-business',
      stage: 'u6',
      kind: 'guide',
      file: '08-commerce-ledger-business.html',
      num: '09',
      badge: 'Stage 6 · 资金与履约架构',
      badgeClass: 'rose',
      title: '钱和券一分都不能错：券包分摊尾差、状态机互斥、反核销四锁与不可变对账设计',
      desc: '电商/本地生活最核心的商业难题：100 元买 3 张券核 1 退 2 如何做到 0 误差？为什么财务账本严禁 DELETE/UPDATE 只能红字冲正？附 5 张高清工程蓝图。',
      projectTag: '复杂交易履约与清结算业务设计精华',
      keywords: '部分退款 尾差 整数分摊 反核销 冷静期 不可变账本 红字冲正 日结 对账 长款 短款 资金守恒'
    },
    {
      id: '08b-v31-dev',
      stage: 'u6',
      kind: 'guide',
      file: '08b-v31-dev-walkthrough.html',
      num: '10',
      badge: 'Stage 6 · 履约清结算参考',
      badgeClass: 'rose',
      title: '履约、部分退款与门店清结算核心实现参考：分摊算法、同事务记账与双边对账',
      desc: '附 7 张高清图解，展示从建表到金额分摊、同步记账、防误撤反核销、6 态退款恢复机、游标日结与渠道双向对账的完整工程落地代码与并发测试思路。',
      projectTag: '复杂履约与清结算完整工程参考实现',
      keywords: 'v3.1 履约 couponallocator 同步记账 expectedverifyid 退款6态 claim_token 游标出账 双向对账'
    },

    // ==================== Stage 7：大项目架构演进、多模块、部署监控与 AI ====================
    {
      id: 'p01-scaffold',
      stage: 'u7',
      kind: 'guide',
      file: 'p01-m1-scaffold-archunit.html',
      num: '11',
      badge: 'Stage 7 · 多模块演进',
      badgeClass: 'purple',
      title: '代码长到几万行怎么防烂尾？从单模块演进到 Maven 多模块与 POM 依赖治理',
      desc: '当你跑通单模块业务后，再来看大项目为什么拆成 7 模块（DDD/COLA）瞬间豁然开朗：吃透 POM 继承聚合、BOM 锁版本、Scope 作用域与 Jar 冲突排除实战。',
      projectTag: '大型工程模块化拆分 + Maven 深度实战',
      keywords: 'maven 多模块 父子工程 pom bom dependencyManagement scope 冲突 exclusions fat jar ddd cola'
    },
    {
      id: 'p05-archunit',
      stage: 'u7',
      kind: 'guide',
      file: 'p05-archunit-guard.html',
      num: '12',
      badge: 'Stage 7 · 架构防腐蚀',
      badgeClass: 'purple',
      title: '团队多人开发怎么防止把分层写乱？ArchUnit 自动化架构守护与测试金字塔',
      desc: '光靠口头约定分层迟早破功！学习用 ArchUnit 把依赖方向规则写成单元测试，谁违规跨层调用直接红灯拦截，以及单元测试 / 集成测试（Testcontainers）分工。',
      projectTag: '自动化架构守护 + 现代测试金字塔',
      keywords: 'archunit asm 架构守护 分层约束 测试金字塔 testcontainers h2'
    },
    {
      id: 'p06-docker',
      stage: 'u7',
      kind: 'guide',
      file: 'p06-docker-middleware.html',
      num: '13',
      badge: 'Stage 7 · 容器化编排',
      badgeClass: 'purple',
      title: '本地与生产环境一键拉起整套中间件：Docker Compose 编排、健康检查与网络排坑',
      desc: '告别手动挨个装软件！学会用一份 docker-compose.yml 一键启动 MySQL、Redis、RabbitMQ、Nacos、XXL-JOB、Prometheus，掌握端口隔离与探活技巧。',
      projectTag: '容器化编排实战 · docker-compose.yml 全解',
      keywords: 'docker compose wsl2 端口映射 mysql redis rabbitmq nacos xxl-job prometheus healthy'
    },
    {
      id: 'p02-infra-db',
      stage: 'u7',
      kind: 'guide',
      file: 'p07-infra-docker-flyway.html',
      num: '14',
      badge: 'Stage 7 · 配置与数据库迁移',
      badgeClass: 'purple',
      title: '多环境配置治理与数据库版本迁移：dev/prod 隔离、连接池调优与 Flyway 实战',
      desc: '多人协作改表怎么不靠群里发 SQL 脚本？学习 Spring Profile 多环境配置安全隔离、HikariCP 参数调优，以及用 Flyway 自动按版本管理数据库 Schema 演进。',
      projectTag: '生产配置规范 + Flyway 版本化数据库迁移',
      keywords: 'application.yml dev prod hikaricp flyway 数据库迁移 schema 版本控制'
    },
    {
      id: '00f-os-linux',
      stage: 'u7',
      kind: 'deep',
      file: '00f-cs-os-linux.html',
      num: '理12',
      badge: 'Stage 7 · 线上排障 OS',
      badgeClass: '',
      title: '操作系统与 Linux 线上排障实战：进程线程、虚拟内存、epoll 零拷贝与 CPU 飙高排查',
      desc: '项目上线后最怕半夜报警！吃透 OS 调度/死锁/IO 多路复用 epoll/零拷贝底层，掌握 top、jstack、df/du、awk/grep 排查 CPU 100% 和磁盘满的实战命令。',
      projectTag: '运维排障必备 · OS 核心原理 + Linux 排查命令',
      keywords: '操作系统 linux 进程 线程 死锁 虚拟内存 epoll 零拷贝 sendfile mmap top jstack awk'
    },
    {
      id: '06-cloud',
      stage: 'u7',
      kind: 'deep',
      file: '06-cloud-sentinel-xxljob.html',
      num: '理13',
      badge: 'Stage 7 · 治理与限流',
      badgeClass: '',
      title: '微服务治理与高可用：CAP、Nacos 动态配置、Sentinel 限流熔断、XXL-JOB 与雪花 ID',
      desc: '系统流量大了怎么稳如泰山？讲清 CAP/BASE、Nacos 动态推配置、Sentinel 4 种限流算法与熔断降级、XXL-JOB 分布式调度与手写防时钟回拨雪花 ID。',
      projectTag: '高可用防雪崩治理 + 分布式 ID 方案',
      keywords: '微服务 cap base nacos sentinel 限流 熔断 令牌桶 滑动窗口 xxl-job 雪花算法 snowflake'
    },
    {
      id: '09-eng',
      stage: 'u7',
      kind: 'deep',
      file: '09-engineering-docker-vue.html',
      num: '理14',
      badge: 'Stage 7 · 全栈交付基建',
      badgeClass: '',
      title: '全栈工程交付手册：Git 团队协作流、多阶段 Dockerfile、Testcontainers 与前后端联调',
      desc: '补齐日常上班最高频的工程素养：Git 分支流（merge/rebase/cherry-pick/revert）、镜像瘦身多阶段 Dockerfile、为什么集成测试禁用 H2，以及 Vue 3 联调部署。',
      projectTag: '企业级研发协作与上线交付规范',
      keywords: 'git merge rebase cherry-pick revert dockerfile 多阶段构建 testcontainers vue3'
    },
    {
      id: '07-ai',
      stage: 'u7',
      kind: 'deep',
      file: '07-ai-agent-springai-rag.html',
      num: '理15',
      badge: 'Stage 7 · AI 后端融合',
      badgeClass: 'rose',
      title: '现代 Java 后端进阶：Spring AI、MCP 工具调用、企业混合 RAG 与 Agent 安全护栏',
      desc: '给传统 Java 后端装上 AI 翅膀：Spring AI ChatClient、@Tool 与 MCP 协议、文档切分与混合检索 RRF、防幻觉与人工审批 HITL 护栏设计。',
      projectTag: '简历差异化加分项 · Java + AI 应用落地',
      keywords: 'spring ai chatclient tool mcp agent rag pgvector rrf rerank hitl prompt'
    },
    {
      id: '11-sysdesign',
      stage: 'u7',
      kind: 'deep',
      file: '11-system-design-qa.html',
      num: '总复盘',
      badge: 'Stage 7 · 面试总复盘',
      badgeClass: 'rose',
      title: '大厂系统设计场景题 & 后端项目 30 分钟高分面试实战讲稿',
      desc: '学完全部 8 个演进阶段后的终极串联：4 步系统设计万能模板、高并发秒杀/延迟关单/短链接/幂等防线，以及可直接对镜演练的 STAR 面试讲稿与反问攻防！',
      projectTag: '二三面决胜 · 系统设计模板 + 面试表达脚本',
      keywords: '系统设计 秒杀 延迟关单 短链接 base62 幂等 面试 讲稿 star 压测'
    }
  ];

  const savedTheme = localStorage.getItem('study_blog_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  window.toggleTheme = function () {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('study_blog_theme', next);
    updateThemeBtn();
  };

  function updateThemeBtn() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.textContent = isDark ? '☀️ 浅色阅读' : '🌙 夜间模式';
  }

  window.toggleDone = function (chapterId) {
    const key = 'study_done_' + chapterId;
    const next = localStorage.getItem(key) === '1' ? '0' : '1';
    localStorage.setItem(key, next);
    renderDoneState(chapterId);
  };

  function renderDoneState(chapterId) {
    const btn = document.getElementById('mark-done-btn');
    if (!btn) return;
    const done = localStorage.getItem('study_done_' + chapterId) === '1';
    btn.textContent = done ? '✅ 已学完本专题（点击取消）' : '⬜ 标记本专题为已学完';
    btn.classList.toggle('btn-primary', !done);
  }

  function injectChrome() {
    const curId = document.body.getAttribute('data-chapter');
    const isChapter = !!curId;
    const homeHref = isChapter ? '../index.html' : 'index.html';
    const topbar = document.getElementById('site-topbar');
    const curObj = window.COURSE_CHAPTERS.find(c => c.id === curId);
    const curStageId = curObj ? curObj.stage : 'u0';

    if (topbar) {
      const prefix = isChapter ? '../' : '';
      const params = new URLSearchParams(window.location.search);
      const urlKind = params.get('kind') || '';
      const activeHome = !isChapter && !urlKind ? 'active' : '';
      const activeGuide = (!isChapter && urlKind === 'guide') || (isChapter && curObj && curObj.kind === 'guide') ? 'active' : '';
      const activeDeep = (!isChapter && urlKind === 'deep') || (isChapter && curObj && curObj.kind === 'deep') ? 'active' : '';
      topbar.className = 'topbar';
      topbar.innerHTML = `
        <a class="brand" href="${homeHref}">
          <span class="brand-logo">演</span>
          <span>Java 后端项目演进 &amp; 随堂知识库</span>
        </a>
        <nav class="topbar-nav" aria-label="全站主导航">
          <a class="topbar-link ${activeHome}" href="${prefix}index.html">统一演进路线（Stage 0~7）</a>
          <a class="topbar-link ${activeGuide}" href="${prefix}index.html?kind=guide">🛠️ 演进实战课</a>
          <a class="topbar-link ${activeDeep}" href="${prefix}index.html?kind=deep">📘 随堂原理与八股</a>
          <a class="topbar-link" href="${prefix}chapters/p00-roadmap-architecture.html">🗺️ 新手第一课</a>
        </nav>
        <div class="topbar-actions">
          <button class="btn" id="theme-toggle" type="button" onclick="toggleTheme()">🌙 夜间模式</button>
        </div>
      `;
    }

    const sidebar = document.getElementById('site-sidebar');
    if (sidebar) {
      const stages = window.COURSE_STAGES.filter(s => s.id !== 'all');
      const groupedHtml = stages.map(st => {
        const items = window.COURSE_CHAPTERS.filter(c => c.stage === st.id);
        const isOpen = st.id === curStageId ? ' open' : '';
        const rows = items.map(ch => {
          const done = localStorage.getItem('study_done_' + ch.id) === '1' ? '✓' : '';
          const active = ch.id === curId ? 'active' : '';
          const tag = ch.kind === 'guide'
            ? '<span class="kind-dot guide">实</span>'
            : '<span class="kind-dot deep">理</span>';
          return `<a class="nav-link ${active}" href="${ch.file}">
            <span style="display:flex;align-items:center;gap:6px;min-width:0;">${tag}<span style="overflow:hidden;text-overflow:ellipsis;">${ch.title.split('：')[0]}</span></span>
            <span style="font-size:12px;color:var(--success);font-weight:800;flex-shrink:0;">${done}</span>
          </a>`;
        }).join('');
        return `<details class="side-stage"${isOpen}>
          <summary><span>${st.shortName}</span><span class="st-arrow">▶</span></summary>
          ${rows}
        </details>`;
      }).join('');
      sidebar.innerHTML = `<div class="side-title">统一演进目录（实=实战 · 理=原理八股）</div>` + groupedHtml +
        `<div class="sidebar-switch"><a href="../index.html">🏠 返回 8 阶段全景路线图</a></div>`;
    }

    const footer = document.getElementById('chapter-footer');
    if (footer && curId) {
      const allChapters = window.COURSE_CHAPTERS;
      const idx = allChapters.findIndex(c => c.id === curId);
      const prev = idx > 0 ? allChapters[idx - 1] : null;
      const next = idx < allChapters.length - 1 ? allChapters[idx + 1] : null;
      footer.className = 'article-footer';
      footer.innerHTML = `
        <div>${prev ? `<a class="btn" href="${prev.file}">← 上一篇：${prev.title.split('：')[0]}</a>` : `<a class="btn" href="../index.html">← 返回全景路线图</a>`}</div>
        <button id="mark-done-btn" class="btn btn-primary" type="button" onclick="toggleDone('${curId}')">⬜ 标记本篇为已掌握</button>
        <div>${next ? `<a class="btn" href="${next.file}">下一篇：${next.title.split('：')[0]} →</a>` : `<a class="btn" href="../index.html">全部学完 · 回首页 →</a>`}</div>
      `;
      renderDoneState(curId);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.qa-card > button.qa-q').forEach(question => {
      const card = question.parentElement;
      const disclosure = document.createElement('details');
      disclosure.className = card.className;
      const summary = document.createElement('summary');
      summary.className = question.className;
      question.querySelector('.qa-icon')?.remove();
      summary.append(...question.childNodes);
      disclosure.append(summary);
      question.remove();
      disclosure.append(...card.childNodes);
      card.replaceWith(disclosure);
    });
    injectChrome();
    updateThemeBtn();

    const bar = document.getElementById('progress-bar');
    if (bar) {
      window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
      });
    }

    const toc = document.getElementById('toc-list');
    const article = document.querySelector('.article');
    if (toc && article) {
      const headings = article.querySelectorAll('h2, h3');
      headings.forEach((hd, idx) => {
        if (!hd.id) hd.id = 'sec-' + idx;
        const a = document.createElement('a');
        a.href = '#' + hd.id;
        a.textContent = hd.textContent;
        if (hd.tagName === 'H3') a.classList.add('h3');
        toc.appendChild(a);
      });
      const links = toc.querySelectorAll('a');
      window.addEventListener('scroll', () => {
        let current = '';
        headings.forEach(hd => {
          if (window.scrollY >= hd.offsetTop - 110) current = hd.id;
        });
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
      });
    }

    function escHtml(s) {
      return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function detectLang(pre, headText) {
      const explicit = pre.getAttribute('data-lang');
      if (explicit) return explicit.toLowerCase();
      const h = (headText || '').toLowerCase();
      if (h.includes('.json') || h.includes('json')) return 'json';
      if (h.includes('.java')) return 'java';
      if (h.includes('pom.xml') || h.includes('.xml')) return 'xml';
      if (h.includes('.yml') || h.includes('.yaml')) return 'yaml';
      if (h.includes('.sql')) return 'sql';
      if (h.includes('powershell') || h.includes('bash') || h.includes('shell') || h.includes('curl')) return 'bash';
      const raw = pre.textContent.trim();
      if (raw.startsWith('{') || raw.startsWith('[')) return 'json';
      if (raw.startsWith('<')) return 'xml';
      if (/^(SELECT|CREATE|UNIQUE|ALTER|--)/i.test(raw)) return 'sql';
      if (/^(package |import |public |@|private )/.test(raw)) return 'java';
      if (/^[a-zA-Z0-9_-]+:\s*(\n|$)/.test(raw)) return 'yaml';
      return 'plain';
    }

    function hlLine(line, lang, state) {
      if (lang === 'java') {
        if (state.inBlock) {
          const endIdx = line.indexOf('*/');
          if (endIdx === -1) return '<span class="hl-cmt">' + escHtml(line) + '</span>';
          state.inBlock = false;
          return '<span class="hl-cmt">' + escHtml(line.slice(0, endIdx + 2)) + '</span>' + hlLine(line.slice(endIdx + 2), lang, state);
        }
        const re = /(\/\*[\s\S]*?\*\/|\/\*.*$|\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b(?:package|import|public|private|protected|class|interface|enum|record|extends|implements|permits|sealed|non-sealed|abstract|static|final|void|return|new|try|catch|finally|throw|throws|if|else|for|while|switch|case|default|yield|instanceof|assert|boolean|int|long|char|byte|double|float|var|this|super|null|true|false|synchronized|volatile|transient)\b|\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?[lLfFdD]?)\b|\b[A-Z][A-Za-z0-9_]*\b)/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('/*') && !tok.endsWith('*/')) {
            state.inBlock = true;
            out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('//') || tok.startsWith('/*')) {
            out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('"') || tok.startsWith("'")) {
            out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('@')) {
            out += '<span class="hl-ann">' + escHtml(tok) + '</span>';
          } else if (/^(?:0x|\d)/.test(tok)) {
            out += '<span class="hl-num">' + escHtml(tok) + '</span>';
          } else if (/^[A-Z]/.test(tok)) {
            out += '<span class="hl-type">' + escHtml(tok) + '</span>';
          } else {
            out += '<span class="hl-kw">' + escHtml(tok) + '</span>';
          }
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      if (lang === 'xml') {
        if (state.inXmlBlock) {
          const endIdx = line.indexOf('-->');
          if (endIdx === -1) return '<span class="hl-cmt">' + escHtml(line) + '</span>';
          state.inXmlBlock = false;
          return '<span class="hl-cmt">' + escHtml(line.slice(0, endIdx + 3)) + '</span>' + hlLine(line.slice(endIdx + 3), lang, state);
        }
        const re = /(<!--[\s\S]*?-->|<!--.*$|<\/?[A-Za-z_][\w:.-]*|\/?>|"[^"]*")/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('<!--') && !tok.endsWith('-->')) {
            state.inXmlBlock = true;
            out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('<!--')) out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('"')) out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('<')) out += '<span class="hl-tag">' + escHtml(tok) + '</span>';
          else out += '<span class="hl-tag">' + escHtml(tok) + '</span>';
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      if (lang === 'yaml') {
        let cIdx = -1, inSq = false, inDq = false;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (ch === "'" && !inDq) inSq = !inSq;
          else if (ch === '"' && !inSq && line[i - 1] !== '\\') inDq = !inDq;
          else if (ch === '#' && !inSq && !inDq && (i === 0 || /\s/.test(line[i - 1]))) {
            cIdx = i;
            break;
          }
        }
        const mainPart = cIdx >= 0 ? line.slice(0, cIdx) : line;
        const cmtPart = cIdx >= 0 ? '<span class="hl-cmt">' + escHtml(line.slice(cIdx)) + '</span>' : '';
        const km = mainPart.match(/^(\s*-?\s*)([A-Za-z0-9_.-]+)(:)(.*)$/);
        if (km) {
          const vre = /("[^"]*"|'[^']*'|\$\{[^}]+\}|\b(?:true|false|null|\d+)\b)/g;
          let vout = '', vlast = 0, vm;
          while ((vm = vre.exec(km[4])) !== null) {
            vout += escHtml(km[4].slice(vlast, vm.index));
            const t = vm[0];
            if (t.startsWith('"') || t.startsWith("'")) vout += '<span class="hl-str">' + escHtml(t) + '</span>';
            else if (t.startsWith('${')) vout += '<span class="hl-ann">' + escHtml(t) + '</span>';
            else vout += '<span class="hl-num">' + escHtml(t) + '</span>';
            vlast = vre.lastIndex;
          }
          vout += escHtml(km[4].slice(vlast));
          return escHtml(km[1]) + '<span class="hl-key">' + escHtml(km[2]) + '</span>' + escHtml(km[3]) + vout + cmtPart;
        }
        return escHtml(mainPart) + cmtPart;
      }
      if (lang === 'json') {
        const re = /("(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?)/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('"')) {
            const rest = line.slice(re.lastIndex);
            if (/^\s*:/.test(rest)) out += '<span class="hl-key">' + escHtml(tok) + '</span>';
            else out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          } else {
            out += '<span class="hl-num">' + escHtml(tok) + '</span>';
          }
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      if (lang === 'sql') {
        const re = /(--.*$|'[^']*'|\b(?:CREATE|TABLE|PRIMARY|KEY|UNIQUE|NOT|NULL|DEFAULT|CURRENT_TIMESTAMP|BIGINT|VARCHAR|DATETIME|INT|DECIMAL|TINYINT|SELECT|FROM|WHERE|INSERT|INTO|UPDATE|SET|DELETE|AND|OR|IN|USE|SHOW|TABLES|INDEX|ENGINE|COMMENT|AUTO_INCREMENT)\b|\b\d+\b)/gi;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('--')) out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          else if (tok.startsWith("'")) out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          else if (/^\d+$/.test(tok)) out += '<span class="hl-num">' + escHtml(tok) + '</span>';
          else out += '<span class="hl-kw">' + escHtml(tok) + '</span>';
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      if (lang === 'bash') {
        const re = /(#.*$|"[^"]*"|'[^']*'|\$[A-Za-z0-9_:]+|\.\\mvnw\.cmd|\.\/mvnw|\b(?:java|javac|mvn|docker|mysql|curl|git|echo|grep|exec|netstat|findstr|cd|mkdir)\b)/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('#')) out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('"') || tok.startsWith("'")) out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('$')) out += '<span class="hl-ann">' + escHtml(tok) + '</span>';
          else out += '<span class="hl-kw">' + escHtml(tok) + '</span>';
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      return escHtml(line);
    }

    function parseHighlightLines(spec) {
      const set = new Set();
      if (!spec) return set;
      spec.split(',').forEach(part => {
        const p = part.trim();
        if (!p) return;
        const m = p.match(/^(\d+)\s*-\s*(\d+)$/);
        if (m) {
          const a = parseInt(m[1], 10), b = parseInt(m[2], 10);
          for (let i = a; i <= b; i++) set.add(i);
        } else if (/^\d+$/.test(p)) {
          set.add(parseInt(p, 10));
        }
      });
      return set;
    }

    function splitHighlightedHtmlByLine(html) {
      const openStack = [];
      const outLines = [];
      let cur = '';
      const tokenRe = /(<span\b[^>]*>|<\/span>|\n)/g;
      let last = 0, m;
      while ((m = tokenRe.exec(html)) !== null) {
        cur += html.slice(last, m.index);
        const tok = m[0];
        if (tok === '\n') {
          for (let i = openStack.length - 1; i >= 0; i--) cur += '</span>';
          outLines.push(cur);
          cur = openStack.join('');
        } else if (tok === '</span>') {
          openStack.pop();
          cur += tok;
        } else {
          openStack.push(tok);
          cur += tok;
        }
        last = tokenRe.lastIndex;
      }
      cur += html.slice(last);
      for (let i = openStack.length - 1; i >= 0; i--) cur += '</span>';
      outLines.push(cur);
      return outLines;
    }

    function stylizeCalloutNums(lineHtml) {
      return lineHtml.replace(/([①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮])/g, '<span class="code-callout">$1</span>');
    }

    function renderAllCodeBlocks() {
      document.querySelectorAll('.code-wrap').forEach(wrap => {
        const btn = wrap.querySelector('.copy-btn');
        const code = wrap.querySelector('pre');
        const head = wrap.querySelector('.code-head');
        const headSpan = head ? head.querySelector('span') : null;
        if (!code) return;
        const raw = code.dataset.rawCode !== undefined
          ? code.dataset.rawCode
          : code.textContent.replace(/\r\n/g, '\n').replace(/\n+$/, '');
        code.dataset.rawCode = raw;
        const lang = detectLang(code, headSpan ? headSpan.textContent : '');
        const hlSet = parseHighlightLines(code.getAttribute('data-hl'));

        if (head && headSpan && !head.querySelector('.lang-badge') && lang !== 'plain') {
          const left = document.createElement('div');
          left.className = 'code-head-left';
          const badge = document.createElement('span');
          badge.className = 'lang-badge';
          badge.textContent = lang.toUpperCase();
          headSpan.parentNode.insertBefore(left, headSpan);
          left.appendChild(badge);
          left.appendChild(headSpan);
        }

        let linesHtml;
        if (window.hljs && lang !== 'plain' && window.hljs.getLanguage(lang)) {
          const hlResult = window.hljs.highlight(raw, { language: lang, ignoreIllegals: true }).value;
          linesHtml = splitHighlightedHtmlByLine(hlResult);
        } else {
          const state = { inBlock: false, inXmlBlock: false };
          linesHtml = raw.split('\n').map(ln => hlLine(ln, lang, state));
        }

        code.innerHTML = linesHtml.map((lnHtml, idx) => {
          const num = idx + 1;
          const hlCls = hlSet.has(num) ? ' is-hl' : '';
          return `<span class="code-line${hlCls}"><span class="line-no">${num}</span><span class="line-code">${stylizeCalloutNums(lnHtml)}</span></span>`;
        }).join('');
        code.classList.add('hl-ready');

        if (head && btn && !head.querySelector('.wrap-btn')) {
          const actions = document.createElement('div');
          actions.className = 'code-head-actions';
          const wrapBtn = document.createElement('button');
          wrapBtn.type = 'button';
          wrapBtn.className = 'wrap-btn';
          wrapBtn.textContent = '单行滚动';
          wrapBtn.title = '切换自动换行 / 单行横向滚动';
          wrapBtn.addEventListener('click', () => {
            const isNoWrap = wrap.classList.toggle('no-wrap');
            wrapBtn.textContent = isNoWrap ? '自动换行' : '单行滚动';
          });
          btn.parentNode.insertBefore(actions, btn);
          actions.appendChild(wrapBtn);
          actions.appendChild(btn);
        }

        if (btn && !btn.dataset.bound) {
          btn.dataset.bound = '1';
          btn.addEventListener('click', async () => {
            try {
              await navigator.clipboard.writeText(code.dataset.rawCode || code.innerText);
              btn.textContent = '已复制 ✓';
              setTimeout(() => (btn.textContent = '复制代码'), 1600);
            } catch {
              btn.textContent = '复制失败';
            }
          });
        }
      });
    }

    renderAllCodeBlocks();

    // Auto-load local Highlight.js if a chapter page didn't include the script tag explicitly
    if (!window.hljs && document.querySelector('.code-wrap')) {
      const s = document.createElement('script');
      const isChapter = !!document.body.getAttribute('data-chapter');
      s.src = (isChapter ? '../' : '') + 'assets/vendor/highlight.min.js';
      s.onload = () => renderAllCodeBlocks();
      document.head.appendChild(s);
    }

    document.querySelectorAll('.checklist-box input[type="checkbox"][data-check-key]').forEach(cb => {
      const key = 'chk_' + cb.getAttribute('data-check-key');
      cb.checked = localStorage.getItem(key) === '1';
      cb.addEventListener('change', () => {
        localStorage.setItem(key, cb.checked ? '1' : '0');
      });
    });
  });
})();
