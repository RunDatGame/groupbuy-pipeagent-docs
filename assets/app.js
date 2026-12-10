(function () {
  window.COURSE_STAGES = [
    {
      id: 'all',
      shortName: '全部阶段',
      name: '全部 8 个演进阶段',
      problem: '按真实业务系统的演进顺序组织实践与底层原理。'
    },
    {
      id: 'u0',
      shortName: 'Stage 0 · 起步与基础',
      name: 'Stage 0 · 工程概览、开发环境与 Java 语言基础',
      problem: '建立后端架构演进视角，配置本地工具链，夯实 Java 语法、集合与计算机基础。'
    },
    {
      id: 'u1',
      shortName: 'Stage 1 · 最小业务闭环',
      name: 'Stage 1 · 最小可用闭环（MVP）：Web 接口、数据库 CRUD 与工程规范',
      problem: '先用标准单模块三层架构打通 HTTP 请求、业务逻辑、MySQL 读写、统一响应与异常日志。'
    },
    {
      id: 'u2',
      shortName: 'Stage 2 · 认证与权限',
      name: 'Stage 2 · 用户认证、多角色权限控制与 Spring 核心机制',
      problem: '解决接口越权访问与身份识别问题，理解 JWT 认证、Spring Security 过滤链及声明式事务边界。'
    },
    {
      id: 'u3',
      shortName: 'Stage 3 · 解耦与读缓存',
      name: 'Stage 3 · 复杂规则解耦与 Redis 读缓存优化',
      problem: '应对多变业务规则导致的代码膨胀，并通过旁路缓存、缓存三防与位图缓解高并发读压力。'
    },
    {
      id: 'u4',
      shortName: 'Stage 4 · 防超卖与并发',
      name: 'Stage 4 · 高并发写交易：库存防超卖、幂等防重与并发内核',
      problem: '解决并发抢购引发的库存超卖与重复下单问题，掌握数据库锁机制、Redis Lua 与 Java 并发模型。'
    },
    {
      id: 'u5',
      shortName: 'Stage 5 · 异步与消息',
      name: 'Stage 5 · 支付回调、消息队列异步解耦与最终一致性',
      problem: '降低核心交易链路耗时，借助本地消息表 Outbox 与幂等消费消除跨库与 MQ 投递丢单风险。'
    },
    {
      id: 'u6',
      shortName: 'Stage 6 · 履约与账本',
      name: 'Stage 6 · 复杂交易履约：金额分摊、状态机、部分退款与资金对账',
      problem: '保障核销、反核销、部分退款及门店清结算场景下的金额精度与账务资金守恒。'
    },
    {
      id: 'u7',
      shortName: 'Stage 7 · 工程化与运维',
      name: 'Stage 7 · 工程化演进：多模块拆分、容器部署、高可用治理与 AI 集成',
      problem: '在代码规模与并发持续增长后，完成多模块解耦、自动化架构约束、容器化交付、限流排障与 AI 扩展。'
    }
  ];

  window.COURSE_CHAPTERS = [
    // ==================== Stage 0：工程概览、开发环境与 Java 语言基础 ====================
    {
      id: 'p00-roadmap',
      stage: 'u0',
      kind: 'guide',
      file: 'p00-roadmap-architecture.html',
      num: '01',
      badge: 'Stage 0 · 架构演进',
      badgeClass: 'purple',
      title: '后端系统演进路线与工程目录结构',
      desc: '梳理 Java 后端系统如何从单模块三层 CRUD 随业务与流量痛点演进至缓存、防超卖、异步消息、资金账本与多模块分层，并对照常规目录与多模块映射关系。',
      projectTag: '架构总览 · 单模块三层与多模块演进对照',
      keywords: '路线图 演进 开发流程 mvp 三层架构 ddd cola 项目结构 目录'
    },
    {
      id: 'p01b-env',
      stage: 'u0',
      kind: 'guide',
      file: 'p01b-env-setup.html',
      num: '02',
      badge: 'Stage 0 · 环境配置',
      badgeClass: 'purple',
      title: 'Java 21 开发环境配置与工具链原理',
      desc: '说明 JDK/JRE/JVM 编译运行机制、环境变量、Maven 镜像与 Wrapper、Git 基础工作流及 .gitignore 规范，完成本地工具链验证。',
      projectTag: '工具链配置 · JDK 21 / Maven 3.9 / Git / IDEA / Docker',
      keywords: 'jdk21 jvm jre java_home idea sdk mvnw settings.xml 阿里云镜像 gitignore git docker'
    },
    {
      id: '00a-java-base',
      stage: 'u0',
      kind: 'deep',
      file: '00a-java-oop-core.html',
      num: '基01',
      badge: 'Stage 0 · 语言基础',
      badgeClass: 'green',
      title: 'Java 核心与现代语法：面向对象、BigDecimal、反射代理与 Java 21',
      desc: '覆盖 Integer 缓存、String 常量池、BigDecimal 精度控制、IO 流、LocalDateTime、JDK 与 CGLIB 动态代理、泛型与 Record。',
      projectTag: 'Java 语言核心与高频基础要点',
      keywords: 'java 基础 oop 面向对象 integer 位运算 string bigdecimal io localdatetime 反射 动态代理 泛型 record'
    },
    {
      id: '00b-collections',
      stage: 'u0',
      kind: 'deep',
      file: '00b-java-collections-jvm.html',
      num: '基02',
      badge: 'Stage 0 · 集合源码',
      badgeClass: 'green',
      title: 'Java 集合框架底层实现：HashMap 扩容红黑树与并发集合',
      desc: '剖析 ArrayList 扩容、Fail-Fast 机制、HashMap 1.7/1.8 拆链与树化、ConcurrentHashMap 并发控制与阻塞队列实现。',
      projectTag: '常用数据结构容器与源码要点',
      keywords: '集合 arraylist hashmap 1.7 1.8 红黑树 扩容 concurrenthashmap blockingqueue fail-fast'
    },
    {
      id: '00h-coa',
      stage: 'u0',
      kind: 'deep',
      file: '00h-cs-coa-architecture.html',
      num: '基03',
      badge: 'Stage 0 · 计组基础',
      badgeClass: 'green',
      title: '计算机组成原理：补码、IEEE754、CPU 缓存、MESI 伪共享与 DMA',
      desc: '从硬件视角理解浮点数精度误差、多级缓存与局部性原理、Cache Line 伪共享、内存屏障与 DMA 零拷贝。',
      projectTag: '硬件底层与内存可见性基础',
      keywords: '计算机组成原理 补码 ieee754 局部性原理 缓存行 mesi 伪共享 内存屏障 dma'
    },
    {
      id: '00g-dsa',
      stage: 'u0',
      kind: 'deep',
      file: '00g-dsa-leetcode-hot.html',
      num: '基04',
      badge: 'Stage 0 · 数据结构算法',
      badgeClass: 'green',
      title: '数据结构与高频算法实现：排序、手写 LRU、并查集与常见题型',
      desc: '涵盖 O(1) LRU Cache 实现、堆/单调栈/Trie/并查集、基础排序算法与高频算法题 Java 代码模板。',
      projectTag: '常用算法结构与编码模板',
      keywords: '数据结构 算法 leetcode lru lfu 快排 归并 堆排序 topk 并查集 trie 动态规划'
    },

    // ==================== Stage 1：最小业务闭环（MVP） ====================
    {
      id: 'p04-first-api',
      stage: 'u1',
      kind: 'guide',
      file: 'p04-first-api-traceid.html',
      num: '03',
      badge: 'Stage 1 · Web 接口',
      badgeClass: 'purple',
      title: '第一个 Web 接口实现：HTTP/JSON、分层调用、Spring IoC 与断点调试',
      desc: '从 HTTP 报文与基础 Java 语法切入，实现 /ping 与 /info 接口，结合 IDEA 断点调试理解 DispatcherServlet 与构造器注入机制。',
      projectTag: 'HTTP 请求入口 · Controller / Service / DTO / Spring IoC',
      keywords: 'http json url 端口 controller service 构造器注入 autowired spring ioc dispatcherservlet debug 断点'
    },
    {
      id: 'p02-mvp-crud',
      stage: 'u1',
      kind: 'guide',
      file: 'p02-mvp-crud-lifecycle.html',
      num: '04',
      badge: 'Stage 1 · CRUD 闭环',
      badgeClass: 'purple',
      title: '标准三层 CRUD 完整闭环：从业务需求、数据库建表到 MyBatis-Plus 读写与事务',
      desc: '以活动查询与创建订单为例，演示常规单模块 Spring Boot 项目如何设计表结构、划分 Controller/Service/Mapper 三层、实现增删改查、参数校验与 @Transactional 事务控制。',
      projectTag: '核心业务主流程 · 建表 DDL + 三层 CRUD + 事务边界',
      keywords: 'crud 三层架构 controller service mapper mybatis-plus 建表 ddl 事务 transactional mvp 增删改查 参数校验'
    },
    {
      id: 'p03-types',
      stage: 'u1',
      kind: 'guide',
      file: 'p03-common-types.html',
      num: '05',
      badge: 'Stage 1 · 响应与异常契约',
      badgeClass: 'purple',
      title: '统一接口响应格式、错误码规范与业务异常体系设计',
      desc: '针对接口返回结构不统一与异常处理散乱的问题，设计泛型 Response<T> 信封、分段错误码枚举、无堆栈业务异常及日志安全清洗工具。',
      projectTag: '前后端契约规范 · Response / ResponseCode / AppException',
      keywords: '统一返回 response 泛型 record 错误码 enum 业务异常 appexception fillinstacktrace logs'
    },
    {
      id: 'p04b-trace-ex',
      stage: 'u1',
      kind: 'guide',
      file: 'p04b-traceid-logging-exception.html',
      num: '06',
      badge: 'Stage 1 · 异常与日志',
      badgeClass: 'purple',
      title: '全局异常处理、TraceId 链路日志与 MockMvc 接口测试',
      desc: '通过 @RestControllerAdvice 统一拦截异常、使用 Filter 与 MDC 贯通单次请求日志、配置 Logback 分级滚动落盘并编写 MockMvc 自动化接口测试。',
      projectTag: '接口健壮性与排障基础 · TraceIdFilter / GlobalExceptionHandler',
      keywords: '全局异常 restcontrolleradvice traceid filter mdc threadlocal logback mockmvc'
    },
    {
      id: '00e-network',
      stage: 'u1',
      kind: 'deep',
      file: '00e-cs-network.html',
      num: '理01',
      badge: 'Stage 1 · 计算机网络',
      badgeClass: '',
      title: '计算机网络核心原理：URL 解析、TCP 状态机、HTTP 演进与 HTTPS',
      desc: '梳理 DNS、TCP 三次握手与四次挥手、TIME_WAIT/CLOSE_WAIT、拥塞控制、HTTP 报文结构及 TLS 1.3 握手过程。',
      projectTag: 'Web 通信协议底层原理',
      keywords: '计算机网络 tcp udp dns 三次握手 四次挥手 time_wait close_wait 拥塞控制 http https tls'
    },
    {
      id: '00c-web-http',
      stage: 'u1',
      kind: 'deep',
      file: '00c-web-http-mvc.html',
      num: '理02',
      badge: 'Stage 1 · Spring MVC',
      badgeClass: '',
      title: 'Java Web、Spring MVC 执行流程与 Web 安全基础',
      desc: '详述 DispatcherServlet 请求分发流程、Filter/Interceptor/AOP 执行顺序、CORS 跨域机制、Cookie/Session 及 XSS/CSRF 防护。',
      projectTag: 'Servlet 与 Spring MVC 请求处理机制',
      keywords: 'web spring mvc dispatcherservlet filter interceptor aop cors cookie session xss csrf'
    },
    {
      id: '02a-mysql-sql',
      stage: 'u1',
      kind: 'deep',
      file: '02a-mysql-sql-foundations.html',
      num: '理03',
      badge: 'Stage 1 · MySQL 与 SQL',
      badgeClass: '',
      title: '数据库设计规范与 MySQL 8 SQL 手册：范式、数据类型与查询语句',
      desc: '讲解 1NF~3NF 与反范式快照权衡、外键取舍、DECIMAL 与 utf8mb4 字段选型，以及常用 DDL/DML/JOIN 与窗口函数用法。',
      projectTag: '关系型数据库建模与 SQL 基础',
      keywords: '数据库 范式 反范式 外键 decimal utf8mb4 ddl dml dql sql join having 窗口函数'
    },
    {
      id: '00d-mybatis',
      stage: 'u1',
      kind: 'deep',
      file: '00d-mybatis-data-access.html',
      num: '理04',
      badge: 'Stage 1 · 持久层原理',
      badgeClass: '',
      title: 'JDBC、HikariCP 连接池与 MyBatis-Plus 底层机制',
      desc: '解析 JDBC 到连接池的演进、MyBatis 动态代理 MapperProxy、#{} 与 ${} 差异、N+1 查询问题及一二级缓存注意事项。',
      projectTag: '数据访问层架构与 SQL 映射机制',
      keywords: 'jdbc hikaricp mybatis mybatis-plus mapperproxy #{} ${} sql注入 动态sql n+1 缓存'
    },

    // ==================== Stage 2：认证与权限 ====================
    {
      id: '05-spring',
      stage: 'u2',
      kind: 'deep',
      file: '05-spring-security-ddd.html',
      num: '理05',
      badge: 'Stage 2 · Spring 内核',
      badgeClass: '',
      title: 'Spring Boot 3 自动装配、Bean 生命周期、三级缓存、事务机制与 Security JWT',
      desc: '系统梳理自动装配原理、Bean 生命周期与三级缓存循环依赖、@Transactional 常见失效场景及 Spring Security + JWT 认证流程。',
      projectTag: 'Spring 核心机制、事务控制与安全认证',
      keywords: 'spring boot 自动装配 starter bean生命周期 三级缓存 循环依赖 事务 传播 失效 security jwt'
    },

    // ==================== Stage 3：复杂业务解耦与 Redis 读缓存 ====================
    {
      id: 'p10-m2-trial',
      stage: 'u3',
      kind: 'guide',
      file: 'p10-m2-trial-chain-domain.html',
      num: '07',
      badge: 'Stage 3 · 责任链解耦',
      badgeClass: 'purple',
      title: '多条件校验解耦：责任链模式、按 I/O 成本排序短路与入口限流',
      desc: '针对下单前多维校验逻辑耦合问题，采用责任链模式与聚合快照减少网络往返，并按成本排序快速短路。',
      projectTag: '复杂校验编排 · 责任链 + 聚合查询 + Sentinel',
      keywords: '责任链 校验解耦 if else 聚合快照 order 成本排序 短路 sentinel 限流 试算'
    },
    {
      id: 'p11-m2-aviator',
      stage: 'u3',
      kind: 'guide',
      file: 'p11-m2-discount-aviator-m8.html',
      num: '08',
      badge: 'Stage 3 · 策略与规则引擎',
      badgeClass: 'purple',
      title: '多变促销规则扩展：模板策略工厂与 Aviator 规则引擎沙箱',
      desc: '通过模板方法、策略模式与 EnumMap 工厂消除分支膨胀，引入 Aviator 表达式沙箱实现动态计价与防 RCE 隔离。',
      projectTag: '规则扩展架构 · 策略工厂 + Aviator 沙箱',
      keywords: '策略模式 模板方法 工厂模式 enummap aviator 规则引擎 沙箱 rce cached 满减 折扣'
    },
    {
      id: 'p12-m2-cache',
      stage: 'u3',
      kind: 'guide',
      file: 'p12-m2-cache-three-guards-bitmap.html',
      num: '09',
      badge: 'Stage 3 · Redis 读缓存',
      badgeClass: 'purple',
      title: '高并发读优化：Redis 缓存三防、人群位图分片与故障降级',
      desc: '以 Cache-Aside 模式缓解数据库读压力，落地空值占位防穿透、单飞锁防击穿、TTL 抖动防雪崩、位图分片控大 Key 及 Redis 断连降级。',
      projectTag: '读缓存防护 · 缓存三防 + 位图分片 + 降级回源',
      keywords: 'redis 缓存三防 穿透 击穿 雪崩 单飞锁 bitmap 位图分片 大key 降级 双写一致 aftercommit'
    },
    {
      id: '05b-patterns',
      stage: 'u3',
      kind: 'deep',
      file: '05b-design-patterns.html',
      num: '理06',
      badge: 'Stage 3 · 设计模式',
      badgeClass: '',
      title: '设计模式与 SOLID 原则：单例、策略工厂、模板方法、责任链、代理与状态机',
      desc: '结合后端常见业务场景分析 SOLID 原则与高频设计模式的适用边界及 Java 实现方式。',
      projectTag: '面向对象设计与代码扩展性原则',
      keywords: '设计模式 solid 单例 dcl 工厂 建造者 代理 装饰器 适配器 策略模式 责任链 状态机 模板方法'
    },
    {
      id: '01-redis',
      stage: 'u3',
      kind: 'deep',
      file: '01-redis-mastery.html',
      num: '理07',
      badge: 'Stage 3 · Redis 原理',
      badgeClass: '',
      title: 'Redis 核心原理与高可用架构：数据结构、持久化、Lua、分布式锁与集群',
      desc: '全面梳理 Redis 底层数据结构、IO 多路复用、RDB/AOF 持久化、缓存一致性、Redisson 看门狗及哨兵/Cluster 集群架构。',
      projectTag: '内存缓存、原子脚本与分布式锁专题',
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
      title: '扩展中间件：Nginx 反向代理、Aviator 引擎与 PostgreSQL PgVector',
      desc: '介绍 Nginx Master-Worker 架构与负载均衡配置、Aviator 编译缓存治理以及 PostgreSQL 向量检索机制。',
      projectTag: '入口网关、规则引擎与向量数据库组件',
      keywords: 'nginx 反向代理 负载均衡 sse postgresql pgvector hnsw aviator 规则引擎 沙箱'
    },

    // ==================== Stage 4：高并发防超卖与并发内核 ====================
    {
      id: '02-mysql',
      stage: 'u4',
      kind: 'deep',
      file: '02-mysql-innodb-tx.html',
      num: '理09',
      badge: 'Stage 4 · InnoDB 内核',
      badgeClass: 'amber',
      title: 'MySQL 8 & InnoDB 内核：索引、EXPLAIN、MVCC、锁机制与主从分表',
      desc: '深入解析 Redo/Undo/Binlog 两阶段提交、B+ 树索引与执行计划优化、MVCC ReadView、行锁/间隙锁/临键锁及主从复制与分表方案。',
      projectTag: '数据库事务隔离、并发锁与索引调优',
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
      title: 'Java 21 并发编程与 JVM 内核：锁升级、AQS、线程池、虚拟线程与 GC',
      desc: '详解 JMM 内存模型、synchronized 锁升级、CAS 与 AQS、ThreadLocal、线程池、JDK 21 虚拟线程及 G1/ZGC 垃圾回收机制。',
      projectTag: '多线程并发控制与 JVM 内存管理',
      keywords: '并发 jvm volatile synchronized 锁升级 cas aqs reentrantlock threadlocal 虚拟线程 线程池 双亲委派 g1 zgc oom'
    },

    // ==================== Stage 5：支付回调与消息队列 ====================
    {
      id: '03-rabbitmq',
      stage: 'u5',
      kind: 'deep',
      file: '03-rabbitmq-outbox.html',
      num: '理11',
      badge: 'Stage 5 · MQ 与分布式事务',
      badgeClass: 'amber',
      title: 'RabbitMQ、三大 MQ 选型、本地消息表 Outbox 与分布式事务',
      desc: '对比 RabbitMQ/RocketMQ/Kafka 架构选型，详解 Confirm/死信延迟队列、Outbox + Inbox 幂等投递模式及 2PC/TCC/Saga 方案。',
      projectTag: '消息队列可靠性与分布式最终一致性',
      keywords: 'rabbitmq kafka rocketmq exchange dlx 延迟队列 confirm outbox inbox 幂等 积压 分布式事务 2pc tcc saga'
    },

    // ==================== Stage 6：履约、部分退款与资金账本 ====================
    {
      id: '08-business',
      stage: 'u6',
      kind: 'guide',
      file: '08-commerce-ledger-business.html',
      num: '10',
      badge: 'Stage 6 · 资金与履约架构',
      badgeClass: 'rose',
      title: '交易履约与资金账本设计：整数分摊尾差、状态机互斥、反核销与双向对账',
      desc: '解析券包金额分摊算法、核销与退款并发互斥、冷静期反核销校验、不可变红字冲正账本及三方资金守恒日结架构。',
      projectTag: '交易履约与清结算业务建模',
      keywords: '部分退款 尾差 整数分摊 反核销 冷静期 不可变账本 红字冲正 日结 对账 长款 短款 资金守恒'
    },
    {
      id: '08b-v31-dev',
      stage: 'u6',
      kind: 'guide',
      file: '08b-v31-dev-walkthrough.html',
      num: '11',
      badge: 'Stage 6 · 履约清结算实现',
      badgeClass: 'rose',
      title: '履约、部分退款与清结算工程参考实现：分摊、同事务记账与日结对账',
      desc: '结合 7 张架构图解，给出表结构设计、金额分摊、同步记账、反核销校验、六态退款状态机、游标日结与渠道双边对账核心代码参考。',
      projectTag: '履约与清结算核心代码实现',
      keywords: 'v3.1 履约 couponallocator 同步记账 expectedverifyid 退款6态 claim_token 游标出账 双向对账'
    },

    // ==================== Stage 7：工程化、运维治理与 AI 集成 ====================
    {
      id: 'p01-scaffold',
      stage: 'u7',
      kind: 'guide',
      file: 'p01-m1-scaffold-archunit.html',
      num: '12',
      badge: 'Stage 7 · 多模块演进',
      badgeClass: 'purple',
      title: '大型工程模块化拆分：Maven 父子工程、BOM 版本管理与依赖冲突排查',
      desc: '说明代码规模扩大后从单模块向多模块分层演进的原因，逐行解析根/子模块 POM 依赖治理、Scope 作用域、依赖冲突排除与 Fat JAR 打包。',
      projectTag: '多模块工程管理与 Maven 构建治理',
      keywords: 'maven 多模块 父子工程 pom bom dependencyManagement scope 冲突 exclusions fat jar ddd cola'
    },
    {
      id: 'p05-archunit',
      stage: 'u7',
      kind: 'guide',
      file: 'p05-archunit-guard.html',
      num: '13',
      badge: 'Stage 7 · 架构守护',
      badgeClass: 'purple',
      title: '分层规范自动化约束：ArchUnit 依赖守护与现代测试金字塔',
      desc: '通过 ArchUnit 在测试阶段校验包与模块依赖方向，防止分层腐化，并阐述单元测试与 Testcontainers 集成测试的分工。',
      projectTag: '架构防腐蚀与自动化测试策略',
      keywords: 'archunit asm 架构守护 分层约束 测试金字塔 testcontainers h2'
    },
    {
      id: 'p06-docker',
      stage: 'u7',
      kind: 'guide',
      file: 'p06-docker-middleware.html',
      num: '14',
      badge: 'Stage 7 · 容器化编排',
      badgeClass: 'purple',
      title: '中间件容器化编排：Docker Compose 多服务配置、健康检查与网络隔离',
      desc: '以标准 Docker Compose 编排 MySQL、Redis、RabbitMQ、Nacos、XXL-JOB 与 Prometheus，说明端口规划、探活机制与常见问题排查。',
      projectTag: '容器化环境编排与中间件部署',
      keywords: 'docker compose wsl2 端口映射 mysql redis rabbitmq nacos xxl-job prometheus healthy'
    },
    {
      id: 'p02-infra-db',
      stage: 'u7',
      kind: 'guide',
      file: 'p07-infra-docker-flyway.html',
      num: '15',
      badge: 'Stage 7 · 配置与迁移',
      badgeClass: 'purple',
      title: '多环境配置治理与数据库版本迁移：Profile 隔离、连接池调优与 Flyway',
      desc: '规范 dev/prod 多环境配置与密钥外置，调优 HikariCP 连接池参数，并使用 Flyway 管理可追溯的数据库 Schema 版本迁移。',
      projectTag: '多环境配置规范与数据库版本管理',
      keywords: 'application.yml dev prod hikaricp flyway 数据库迁移 schema 版本控制'
    },
    {
      id: '00f-os-linux',
      stage: 'u7',
      kind: 'deep',
      file: '00f-cs-os-linux.html',
      num: '理12',
      badge: 'Stage 7 · OS 与 Linux',
      badgeClass: '',
      title: '操作系统与 Linux 线上排障：调度、虚拟内存、epoll 零拷贝与常用命令',
      desc: '覆盖进程线程模型、虚拟内存与缺页、IO 多路复用 epoll 与零拷贝机制，以及 top、jstack、df、awk 等线上故障定位命令。',
      projectTag: '操作系统底层与生产排障工具',
      keywords: '操作系统 linux 进程 线程 死锁 虚拟内存 epoll 零拷贝 sendfile mmap top jstack awk'
    },
    {
      id: '06-cloud',
      stage: 'u7',
      kind: 'deep',
      file: '06-cloud-sentinel-xxljob.html',
      num: '理13',
      badge: 'Stage 7 · 高可用治理',
      badgeClass: '',
      title: '分布式治理与高可用：CAP、Nacos 配置、Sentinel 限流熔断、XXL-JOB 与雪花 ID',
      desc: '解析 CAP/BASE 理论、Nacos 配置推送、Sentinel 常见限流算法与熔断策略、XXL-JOB 分布式调度以及雪花 ID 时钟回拨处理。',
      projectTag: '配置中心、限流保护与分布式调度',
      keywords: '微服务 cap base nacos sentinel 限流 熔断 令牌桶 滑动窗口 xxl-job 雪花算法 snowflake'
    },
    {
      id: '09-eng',
      stage: 'u7',
      kind: 'deep',
      file: '09-engineering-docker-vue.html',
      num: '理14',
      badge: 'Stage 7 · 研发工程化',
      badgeClass: '',
      title: '全栈工程交付实践：Git 分支策略、多阶段 Dockerfile、Testcontainers 与前后端联调',
      desc: '总结团队 Git 协作流（merge/rebase/cherry-pick/revert）、多阶段容器镜像构建、真实容器集成测试及 Vue 3 构建部署方式。',
      projectTag: '团队协作流与构建交付规范',
      keywords: 'git merge rebase cherry-pick revert dockerfile 多阶段构建 testcontainers vue3'
    },
    {
      id: '07-ai',
      stage: 'u7',
      kind: 'deep',
      file: '07-ai-agent-springai-rag.html',
      num: '理15',
      badge: 'Stage 7 · AI 工程融合',
      badgeClass: 'rose',
      title: 'Java 后端与 AI 集成：Spring AI、MCP 工具调用、混合 RAG 与 Agent 安全护栏',
      desc: '介绍 Spring AI ChatClient、@Tool 与 MCP 协议、企业知识库混合检索（RRF/Rerank）以及人工确认护栏（HITL）设计。',
      projectTag: 'Spring AI 与检索增强生成工程落地',
      keywords: 'spring ai chatclient tool mcp agent rag pgvector rrf rerank hitl prompt'
    },
    {
      id: '11-sysdesign',
      stage: 'u7',
      kind: 'deep',
      file: '11-system-design-qa.html',
      num: '总复盘',
      badge: 'Stage 7 · 系统设计复盘',
      badgeClass: 'rose',
      title: '后端系统设计常见题型与项目架构复盘框架',
      desc: '整理秒杀限流、延迟关单、短链接、幂等设计等典型系统设计思路，以及完整项目架构表达与技术权衡复盘要点。',
      projectTag: '系统设计方法论与综合复盘',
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
          <span class="brand-logo">J</span>
          <span>Java 后端工程演进与知识库</span>
        </a>
        <nav class="topbar-nav" aria-label="全站主导航">
          <a class="topbar-link ${activeHome}" href="${prefix}index.html">演进路线（Stage 0~7）</a>
          <a class="topbar-link ${activeGuide}" href="${prefix}index.html?kind=guide">工程实践</a>
          <a class="topbar-link ${activeDeep}" href="${prefix}index.html?kind=deep">原理与面试</a>
          <a class="topbar-link" href="${prefix}chapters/p00-roadmap-architecture.html">架构总览</a>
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
      sidebar.innerHTML = `<div class="side-title">演进目录（实=实践 · 理=原理）</div>` + groupedHtml +
        `<div class="sidebar-switch"><a href="../index.html">返回全部 8 阶段目录</a></div>`;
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
