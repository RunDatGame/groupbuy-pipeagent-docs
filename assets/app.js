(function () {
  window.COURSE_STAGES = [
    { id: 'all', name: '全部 29 篇', track: 'all' },
    { id: 's0', name: '阶段〇：计算机基石（计网/OS/计组/算法）', track: 'wiki' },
    { id: 's1', name: '阶段一：Java 核心与 JVM', track: 'wiki' },
    { id: 's2', name: '阶段二：Java 后端、Spring 与设计模式', track: 'wiki' },
    { id: 's3', name: '阶段三：数据库与核心中间件', track: 'wiki' },
    { id: 's4', name: '阶段四：AI、商业架构、Git 与系统设计', track: 'wiki' },
    { id: 'p1', name: '🚀 Stage 1：从零建仓、写基础代码到连库建表（7 课）', track: 'devlog' }
  ];

  window.COURSE_CHAPTERS = [
    // 阶段〇：计算机基础
    {
      id: '00e-network',
      stage: 's0',
      file: '00e-cs-network.html',
      num: '01',
      badge: '阶段〇 · 计网',
      badgeClass: 'rose',
      title: '计算机网络深度通关：IP/NAT、TCP状态机、HTTP 1~3 与 HTTPS',
      desc: 'CIDR/NAT/ARP/ICMP 网络层实操、输入 URL 全过程、三次握手与四次挥手（2MSL/TIME_WAIT/CLOSE_WAIT）、拥塞控制曲线、HTTP 原始报文、TLS 1.3 与 tcpdump。',
      projectTag: '对应简历“计算机网络” + 支付回调 HTTPS 签名验签',
      keywords: '计算机网络 tcp udp cidr nat arp icmp dns 三次握手 四次挥手 time_wait close_wait 2msl 拥塞控制 滑动窗口 http https tls tcpdump ss'
    },
    {
      id: '00f-os-linux',
      stage: 's0',
      file: '00f-cs-os-linux.html',
      num: '02',
      badge: '阶段〇 · OS & Linux',
      badgeClass: 'rose',
      title: '操作系统与 Linux 线上排障：调度、死锁、虚拟内存与 epoll 零拷贝',
      desc: '进程/线程/虚拟线程 Pinning、6 大 IPC、CPU 调度算法、虚拟内存 TLB/缺页置换、select/poll/epoll LT·ET、零拷贝 sendfile/mmap 与 CPU 飙高/磁盘排查 Shell。',
      projectTag: '对应简历“操作系统与 Linux” + top/jstack/awk 排障',
      keywords: '操作系统 linux 进程 线程 协程 虚拟线程 孤儿 僵尸 死锁 虚拟内存 tlb 缺页 bio nio epoll lt et 零拷贝 sendfile mmap top jstack df inode awk grep'
    },
    {
      id: '00h-coa',
      stage: 's0',
      file: '00h-cs-coa-architecture.html',
      num: '03',
      badge: '阶段〇 · 计组硬件',
      badgeClass: 'rose',
      title: '计算机组成原理：补码、IEEE754、CPU 缓存、MESI 伪共享与 DMA',
      desc: '补齐简历核心基石：冯诺依曼、为什么 0.1+0.2!=0.3、大小端序、L1~L3 存储金字塔与局部性原理、Cache Line 伪共享 @Contended、Store Buffer 内存屏障与 DMA。',
      projectTag: '对应简历“计算机组成原理” + BigDecimal 与 volatile 硬件根源',
      keywords: '计算机组成原理 冯诺依曼 补码 ieee754 大小端 局部性原理 缓存行 cache line mesi 伪共享 contended store buffer 内存屏障 分支预测 dma'
    },
    {
      id: '00g-dsa',
      stage: 's0',
      file: '00g-dsa-leetcode-hot.html',
      num: '04',
      badge: '阶段〇 · 数据结构算法',
      badgeClass: 'rose',
      title: '数据结构与校招高频算法全模板：排序、LRU、并查集与 Hot 12 代码',
      desc: '堆/单调栈/Trie/路径压缩并查集代码；随机快排/归并/堆排全手写；纯手工 O(1) LRU Cache；校招最高频 12 道母题完整可运行 Java 解题模板！',
      projectTag: '对应简历“数据结构与算法 + 蓝桥杯” + 手撕代码全模板',
      keywords: '数据结构 算法 leetcode lru lfu 快排 归并 堆排序 topk 并查集 trie 前缀树 链表 二分 滑动窗口 动态规划 单调栈 回溯 布隆'
    },

    // 阶段一：Java 核心
    {
      id: '00a-java-base',
      stage: 's1',
      file: '00a-java-oop-core.html',
      num: '05',
      badge: '阶段一 · Java 核心',
      badgeClass: 'green',
      title: 'Java 核心与现代语法全解：缓存池、IO/日期、反射代理与 Java 21',
      desc: 'Integer 缓存、位运算、String byte[] 与常量池图、BigDecimal 铁律、IO 装饰流、LocalDateTime 替代、JDK vs CGLIB 动态代理代码、泛型 PECS 与 SPI。',
      projectTag: '双项目底座：BigDecimal/Record/JDK·CGLIB 代理与 SPI',
      keywords: 'java 基础 integer 位运算 string bigdecimal io 流 simpledateformat localdatetime finally 反射 动态代理 jdk cglib 泛型 pecs spi stream record'
    },
    {
      id: '00b-collections',
      stage: 's1',
      file: '00b-java-collections-jvm.html',
      num: '06',
      badge: '阶段一 · 集合源码',
      badgeClass: 'green',
      title: 'Java 集合框架底层源码全解：HashMap 1.7/1.8 拆链红黑树与并发集合',
      desc: 'ArrayList 1.5 倍扩容、Fail-Fast 安全删法代码、HashMap 1.7 头插死循环 vs 1.8 高低位无 rehash 扩容、ConcurrentHashMap 桶锁与阻塞队列 4 源码。',
      projectTag: '一面高频王者：HashMap / LinkedHashMap LRU / BlockingQueue',
      keywords: '集合 arraylist arrays.aslist hashmap 1.7 1.8 红黑树 扩容 泊松分布 concurrenthashmap copyonwrite blockingqueue fail-fast'
    },
    {
      id: '04-java',
      stage: 's1',
      file: '04-java-concurrent-jvm.html',
      num: '07',
      badge: '阶段一 · 并发与 JVM',
      badgeClass: 'green',
      title: 'Java 21 并发编程与 JVM 深度全解：锁升级、AQS、虚拟线程与 GC 调优',
      desc: '创建线程 4 写法、JMM 与对象头锁升级 SVG、CAS/LongAdder/AQS 原理、ThreadLocal 泄漏图、线程池与 CompletableFuture；运行时内存区、三色标记、G1/ZGC 调优。',
      projectTag: '双项目并发与内存底座：CountDownLatch 压测 / G1GC 启动参数',
      keywords: '并发 jvm 线程创建 volatile synchronized 锁升级 cas aba aqs reentrantlock threadlocal 虚拟线程 线程池 双亲委派 逃逸分析 三色标记 satb g1 zgc oom'
    },

    // 阶段二：Java 后端、Spring 与设计模式
    {
      id: '00c-web-http',
      stage: 's2',
      file: '00c-web-http-mvc.html',
      num: '08',
      badge: '阶段二 · Web 与安全',
      badgeClass: '',
      title: 'Java Web、Spring MVC 全流程与安全攻防：RestController 到 XSS/CSRF',
      desc: '可跑 RestController + 全局异常代码、DispatcherServlet 9 步链路、Filter/Interceptor/AOP 顺序、CORS 预检与配置、Cookie/Session/JWT、XSS/CSRF/Long 丢精度。',
      projectTag: '双项目接口基石：RestController / CORS / StaffStatusGuard',
      keywords: 'web spring mvc dispatcherservlet filter interceptor aop cors options cookie httponly samesite session jwt xss csrf 越权 long精度'
    },
    {
      id: '00d-mybatis',
      stage: 's2',
      file: '00d-mybatis-data-access.html',
      num: '09',
      badge: '阶段二 · 持久层机制',
      badgeClass: '',
      title: '从 JDBC、HikariCP 到 MyBatis-Plus 底层：动态 SQL 与一二级缓存坑',
      desc: '原生 JDBC 痛点与 HikariCP ConcurrentBag、完整 Mapper+XML 解决 N+1 实战代码、MapperProxy 与 4 大执行对象、#{} vs ${}、一二级缓存为什么禁用与 PO/Entity/DTO。',
      projectTag: '持久层实战：TradeOrderDao / ResultMap / 原生 XML 并发 CAS',
      keywords: 'jdbc preparedstatement hikaricp mybatis mapperproxy executor #{} ${} 动态sql n+1 一级缓存 二级缓存 拦截器 分页插件 mybatis-plus po dto'
    },
    {
      id: '05-spring',
      stage: 's2',
      file: '05-spring-security-ddd.html',
      num: '10',
      badge: '阶段二 · Spring 全家桶',
      badgeClass: '',
      title: 'Spring Boot 3 自动装配、Bean 生命周期、三级缓存与事务 7 失效复现',
      desc: '手写自定义 Starter、Bean 9 步生命周期 SVG、为什么两级缓存不能解决 AOP 循环依赖、@Transactional 7 失效代码对照与 Security JWT + 7 模块 DDD ArchUnit。',
      projectTag: '双项目骨架：AutoConfiguration / TransactionTemplate / ArchUnit',
      keywords: 'spring boot 自动装配 starter bean生命周期 三级缓存 循环依赖 事务 传播 requires_new nested 失效 大事务 security jwt ddd archunit'
    },
    {
      id: '05b-patterns',
      stage: 's2',
      file: '05b-design-patterns.html',
      num: '11',
      badge: '阶段二 · 设计模式',
      badgeClass: '',
      title: '设计模式与 SOLID 原则：DCL/枚举单例、策略工厂、责任链与状态机源码',
      desc: 'SOLID 六原则、手写 DCL 与防反射 Enum 单例、Builder、装饰器 vs 代理 vs 适配器，以及双项目真落地的策略+模板+Map工厂、责任链、状态机、观察者全源码。',
      projectTag: '对应简历“策略模式、责任链、状态机”真实代码落地',
      keywords: '设计模式 solid 单例 dcl 枚举 工厂 建造者 代理 装饰器 适配器 策略模式 责任链 状态机 模板方法 观察者'
    },

    // 阶段三：数据库与核心中间件
    {
      id: '01-redis',
      stage: 's3',
      file: '01-redis-mastery.html',
      num: '12',
      badge: '阶段三 · 重磅 Redis',
      badgeClass: 'rose',
      title: 'Redis 全面通关指南：结构、CLI/Pipeline/事务、Lua 库存与高可用集群',
      desc: '可替代网课的 35KB 全能版：5+3+Stream+布隆、IO 多路复用、CLI/SCAN/Pipeline/MULTI、Bitmap 与 Lua M8 Bug、穿透击穿雪崩、Cache-Aside、Redisson 与 Cluster。',
      projectTag: '拼团项目：StockGateImpl / ActivityRepositoryImpl / Bitmap',
      keywords: 'redis cli scan pipeline multi watch 布隆过滤器 stream bitmap lua redisson rlock 看门狗 持久化 rdb aof 穿透 击穿 雪崩 一致性 哨兵 集群'
    },
    {
      id: '02a-mysql-sql',
      stage: 's3',
      file: '02a-mysql-sql-foundations.html',
      num: '13',
      badge: '阶段三 · 数据库与 SQL (上)',
      badgeClass: 'amber',
      title: '数据库原理与 MySQL 8 零基础全能手册：范式设计、数据类型与完整 SQL',
      desc: 'DB/RDBMS/E-R模型、1NF~3NF 与反范式快照、禁物理外键原因、Server 层与存储引擎、数据类型与 utf8mb4、完整可运行 DDL/DML/DQL、SQL 逻辑顺序、JOIN 与窗口函数！',
      projectTag: '补齐最全数据库基石：表设计规范 / 复杂聚合 / ROW_NUMBER TopN',
      keywords: '数据库 范式 1nf 2nf 3nf 反范式 外键 存储引擎 innodb myisam decimal utf8mb4 datetime timestamp ddl dml dql drop truncate join having 窗口函数 row_number'
    },
    {
      id: '02-mysql',
      stage: 's3',
      file: '02-mysql-innodb-tx.html',
      num: '14',
      badge: '阶段三 · MySQL 内核 (下)',
      badgeClass: 'amber',
      title: 'MySQL 8 & InnoDB 内核精讲：日志 2PC、B+ 树、MVCC、锁、主从与分表',
      desc: 'Buffer Pool LRU/ChangeBuffer/Doublewrite、Redo/Undo/Binlog 2PC、B+ 树 2000万行推导、EXPLAIN、ReadView 4字段与幻读、锁矩阵、主从延迟 5 解法与分库分表双写。',
      projectTag: '双项目核心库：CAS 条件行锁 / 主键游标 / 主从读写与分表规划',
      keywords: 'mysql innodb buffer pool doublewrite redo undo binlog 2pc b+树 explain key_len 延迟关联 mvcc readview 幻读 间隙锁 临键锁 mdl 主从复制 主从延迟 分库分表'
    },
    {
      id: '03-rabbitmq',
      stage: 's3',
      file: '03-rabbitmq-outbox.html',
      num: '15',
      badge: '阶段三 · 消息队列与事务',
      badgeClass: 'amber',
      title: 'RabbitMQ、三大 MQ 选型、Outbox 可靠消息架构与分布式事务全解',
      desc: 'AMQP Channel、Spring AMQP Confirm+Return+DLX 实战代码、RabbitMQ vs RocketMQ vs Kafka 底层与零拷贝、Outbox+Inbox 防丢防重防乱序积压，以及 2PC/TCC/Saga/Outbox。',
      projectTag: '拼团项目：OutboxDispatcher / RabbitConfig / IssueCouponPackCmdExe',
      keywords: 'rabbitmq kafka rocketmq channel exchange dlx 延迟队列 选型 confirm return outbox inbox 乱序 积压 分布式事务 2pc tcc 空回滚 防悬挂 saga'
    },
    {
      id: '06-cloud',
      stage: 's3',
      file: '06-cloud-sentinel-xxljob.html',
      num: '16',
      badge: '阶段三 · 微服务与分布基础',
      badgeClass: 'amber',
      title: '微服务治理、CAP、Nacos AP/CP、Sentinel/XXL-JOB 与手写雪花 ID',
      desc: 'CAP/BASE 理论、Nacos AP Distro vs CP Raft 与长轮询/gRPC、OpenFeign 重试坑、Sentinel 4 限流算法与注解、XXL-JOB 分片对账与手写雪花算法防时钟回拨源码。',
      projectTag: '微服务基建：Nacos / Sentinel / TradeReconcileJobHandler / Snowflake',
      keywords: '微服务 cap base nacos ap cp distro raft openfeign sentinel 滑动窗口 令牌桶 漏桶 熔断 xxl-job 分片 snowflake 雪花算法 时钟回拨 prometheus p99'
    },
    {
      id: '10-middleware',
      stage: 's3',
      file: '10-middleware-nginx-pgvector-aviator.html',
      num: '17',
      badge: '阶段三 · 网关与扩展中间件',
      badgeClass: 'amber',
      title: '中间件补全：Nginx 高并发架构、PostgreSQL PgVector 与 Aviator 引擎',
      desc: 'Nginx Master-Worker/惊群、HTTPS/Gzip/限流/SSE 完整配置、PostgreSQL MVCC/Autovacuum vs MySQL、PgVector HNSW+RRF 混合 SQL 以及 Aviator 沙箱与防 OOM 实战。',
      projectTag: '双项目扩展：nginx.conf / PgVectorStore / AviatorSafeSandbox',
      keywords: 'nginx master worker epoll 反向代理 负载均衡 惊群 sse proxy_buffering postgresql vacuum pgvector hnsw rrf aviator 规则引擎 沙箱'
    },

    // 阶段四：AI、商业架构、工程基建与系统设计
    {
      id: '07-ai',
      stage: 's4',
      file: '07-ai-agent-springai-rag.html',
      num: '18',
      badge: '阶段四 · AI 应用全栈',
      badgeClass: 'rose',
      title: 'AI 应用全栈实战：Spring AI ChatClient、MCP、混合 RAG 与 Agent 护栏',
      desc: 'Spring AI ChatClient/@Tool/MCP Server 实操代码、StateGraph 状态图、企业 RAG 切分/混合检索 RRF/Rerank/上下文裁剪、ToolPolicy+HITL 版本锁、Postgres 租约自愈与 Ollama。',
      projectTag: 'PipeScope 项目：Spring AI 1.1.8 / MCP / PgVector / ToolPolicy / HITL',
      keywords: 'spring ai chatclient structured output tool mcp agent rag pgvector hybrid rrf rerank react stategraph toolpolicy hitl 租约恢复 ollama 幻觉 prompt注入'
    },
    {
      id: '08-business',
      stage: 's4',
      file: '08-commerce-ledger-business.html',
      num: '19',
      badge: '阶段四 · 真实商业架构',
      badgeClass: 'rose',
      title: '商业交易精讲：券包部分退款尾差、反核销四锁与不可变对账实战',
      desc: '带 5 张工程蓝图与分摊/冲正/对账核心代码 SQL：整形分末行尾差算法、uk_coupon_id+CAS 并发互斥、60m 冷静期四门防线反核销、红字冲正账本与三方资金守恒日结。',
      projectTag: '拼团项目 v2.0 核心业务闭环（附 5 张高清工程蓝图）',
      keywords: '部分退款 尾差 整数分摊 反核销 冷静期 不可变账本 红字冲正 voided reversal 日结 对账 长款 短款 资金守恒'
    },
    {
      id: '08b-v31-dev',
      stage: 's4',
      file: '08b-v31-dev-walkthrough.html',
      num: '20',
      badge: '阶段四 · v3.1 全栈源码实战',
      badgeClass: 'rose',
      title: 'v3.1 履约、退款与清结算手把手开发手册：从 Flyway V9 到每层核心源码',
      desc: '附 7 张高清卡片图解，严格按 7 模块 DDD 逐层给出真实源码：V9 SQL、CouponAllocator、核销同步记账、防误撤 V2 反核销、退款 6 态与 claim_token、游标出账、模拟渠道双对账与并发测试！',
      projectTag: '拼团项目 v3.1 定稿手把手开发博客（每层完整可抄源码）',
      keywords: 'v3.1 开发流程 源码 flyway v9 couponallocator 同步记账 expectedverifyid 退款6态 claim_token 游标出账 模拟渠道 双向对账 archunit testcontainers'
    },
    {
      id: '09-eng',
      stage: 's4',
      file: '09-engineering-docker-vue.html',
      num: '21',
      badge: '阶段四 · Git 与全栈工程',
      badgeClass: '',
      title: '全栈工程基建手册：Git 团队流、Maven 冲突、Docker 多阶段与测试联调',
      desc: '全面补齐简历 Git 工作流与 merge/rebase/cherry-pick/reset vs revert、Maven dependency:tree 排错、多阶段 Dockerfile、Testcontainers 为什么禁 H2、Vue/Three.js 与 Python 协同。',
      projectTag: '对应简历“Git/Maven/Docker” + ConcurrencyIT / Vue3 / React+Three.js',
      keywords: 'git stash merge rebase cherry-pick reset revert bisect maven dependency tree 冲突 docker dockerfile 多阶段 compose testcontainers vue3 threejs python worker'
    },
    {
      id: '11-sysdesign',
      stage: 's4',
      file: '11-system-design-qa.html',
      num: '22',
      badge: '阶段四 · 系统设计与面经',
      badgeClass: 'rose',
      title: '大厂系统设计场景题 & 两大核心项目 30 分钟高分面试实战讲稿',
      desc: '4 步系统设计模板、高并发秒杀 5 层架构、15m 关单 4 方案对比、Base62 短链接完整代码与幂等 6 防线，以及可直接对镜口述的双项目 STAR 讲稿与 6 轮反问攻防脚本！',
      projectTag: '校招二三面决胜：场景设计 + 双项目深度口述讲稿',
      keywords: '系统设计 秒杀 热点拆分 延迟关单 时间轮 短链接 base62 301 302 幂等 面试 讲稿 star 压测'
    },

    // ============ 独立连载专栏：团购平台从 0 到 1 手把手教学（Stage 1 共 7 课） ============
    {
      id: 'p00-roadmap',
      stage: 'p1',
      file: 'p00-roadmap-architecture.html',
      num: '第01课',
      badge: 'Stage 1 · 第 01 课',
      badgeClass: 'purple',
      title: '项目导览：我们要做一个什么团购系统？新手也能听懂的 7 模块分工',
      desc: '零代码入门：用“开餐馆分工”讲透 7 个 Maven 模块各自干什么、以后写代码怎么找文件夹，以及 Stage 1 全部 7 课的学习顺序。',
      projectTag: '手把手教学 · 第 01 课：搞懂业务与模块分工',
      keywords: '教学 从0到1 导览 7模块 分工 餐馆比喻 依赖倒置 路线图'
    },
    {
      id: 'p01-scaffold',
      stage: 'p1',
      file: 'p01-m1-scaffold-archunit.html',
      num: '第02课',
      badge: 'Stage 1 · 第 02 课',
      badgeClass: 'purple',
      title: '动手建项目：环境准备、用 IDEA 新建父工程与 7 个子模块',
      desc: '5 步手把手建仓：检查 JDK 21、写父 pom.xml 统一管版本、逐个配好 7 个子模块依赖、避开 Nacos 3 版本冲突，并跑通第一次编译。',
      projectTag: '手把手教学 · 第 02 课：Maven 父子工程建仓',
      keywords: 'idea jdk21 maven 父子工程 pom bom dependencyManagement parameters nacos3 冲突 编译'
    },
    {
      id: 'p03-types',
      stage: 'p1',
      file: 'p03-common-types.html',
      num: '第03课',
      badge: 'Stage 1 · 第 03 课',
      badgeClass: 'purple',
      title: '编写公共基础包：统一返回格式、错误码、业务异常与日志防注入',
      desc: '专注写好 groupbuy-types 的 5 个小文件：Constants 常量、Java 21 record 版 Response 信封、分段错误码、轻量业务异常与 Logs 日志清洗。',
      projectTag: '手把手教学 · 第 03 课：groupbuy-types 公共基座',
      keywords: 'types constants response record responsecode 错误码 appexception fillinstacktrace logs 日志注入'
    },
    {
      id: 'p04-first-api',
      stage: 'p1',
      file: 'p04-first-api-traceid.html',
      num: '第04课',
      badge: 'Stage 1 · 第 04 课',
      badgeClass: 'purple',
      title: '跑通第一个接口：写 /ping 和 /info，加上链路号与全局异常处理',
      desc: '零数据库先把项目跑起来：写启动类与最简 yml、串通 Controller→QryExe→Domain、加 TraceIdFilter 快递单号与全局异常翻译官，浏览器直接验 JSON！',
      projectTag: '手把手教学 · 第 04 课：点亮第一个 HTTP 接口',
      keywords: 'application ping info systemcontroller serviceinfoqryexe traceidfilter mdc globalexceptionhandler 404'
    },
    {
      id: 'p05-archunit',
      stage: 'p1',
      file: 'p05-archunit-guard.html',
      num: '第05课',
      badge: 'Stage 1 · 第 05 课',
      badgeClass: 'purple',
      title: '给代码装上“防乱写警报”：手把手写 ArchUnit 架构测试',
      desc: '零基础学架构单元测试：用大白话读懂 7 条防越界规则、写出 ArchitectureTest.java，再亲手做一次故意违规实验看它秒报红灯！',
      projectTag: '手把手教学 · 第 05 课：ArchUnit 自动防越界',
      keywords: 'archunit 架构测试 单元测试 依赖倒置 规则 防越界 architecturetest'
    },
    {
      id: 'p06-docker',
      stage: 'p1',
      file: 'p06-docker-middleware.html',
      num: '第06课',
      badge: 'Stage 1 · 第 06 课',
      badgeClass: 'purple',
      title: '搭好本地运行环境：用 Docker 一键拉起 MySQL、Redis、RabbitMQ 等 7 个服务',
      desc: '新手友好 Docker 实操：一图看懂宿主机避撞端口与容器内网端口、排掉 Nacos 3 与 XXL-JOB 探活坑，一条命令拉起全部 7 个健康服务！',
      projectTag: '手把手教学 · 第 06 课：Docker Compose 7 容器',
      keywords: 'docker compose 端口映射 mysql redis rabbitmq nacos3 xxl-job prometheus grafana healthy'
    },
    {
      id: 'p02-infra-db',
      stage: 'p1',
      file: 'p02-infra-docker-flyway.html',
      num: '第07课',
      badge: 'Stage 1 · 第 07 课',
      badgeClass: 'purple',
      title: '连上数据库与自动建表：配好 Spring Boot 参数，用 Flyway 建出 18 张业务表',
      desc: 'Stage 1 收官实操：拆清 base/dev/prod 三份配置、大白话听懂连接池设 20 与 accept-count=1000，按 4 个场景认清 V1 18 张表并一键自动建库！',
      projectTag: '手把手教学 · 第 07 课：三态配置 + Flyway V1 18 表',
      keywords: 'application.yml dev prod hikaricp accept-count flyway v1 sql 18张表 participation_guard outbox show tables'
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
    const isChapter = !!document.body.getAttribute('data-chapter');
    const homeHref = isChapter ? '../index.html' : 'index.html';
    const topbar = document.getElementById('site-topbar');
    const curObj = window.COURSE_CHAPTERS.find(c => c.id === curId);
    const curTrack = curObj ? (curObj.stage.startsWith('p') ? 'devlog' : 'wiki') : 'wiki';

    if (topbar) {
      topbar.className = 'topbar';
      const backUrl = isChapter && curTrack === 'devlog' ? '../index.html?track=devlog' : homeHref;
      const backLabel = isChapter && curTrack === 'devlog' ? '🚀 返回连载专栏总览' : '🏠 返回总览';
      topbar.innerHTML = `
        <a class="brand" href="${homeHref}">
          <span class="brand-logo">学</span>
          <span>Java 全栈百科 &amp; 项目实战连载</span>
        </a>
        <div class="topbar-actions">
          ${isChapter ? `<a class="btn" href="${backUrl}">${backLabel}</a>` : ''}
          <button class="btn" id="theme-toggle" type="button" onclick="toggleTheme()">🌙 夜间模式</button>
        </div>
      `;
    }

    const sidebar = document.getElementById('site-sidebar');
    if (sidebar) {
      const stages = window.COURSE_STAGES.filter(s => s.id !== 'all');
      // Put current track stages first in sidebar
      const orderedStages = [
        ...stages.filter(s => s.track === curTrack),
        ...stages.filter(s => s.track !== curTrack)
      ];
      const groupedHtml = orderedStages.map((st, idx) => {
        const items = window.COURSE_CHAPTERS.filter(c => c.stage === st.id);
        const rows = items.map(ch => {
          const done = localStorage.getItem('study_done_' + ch.id) === '1' ? '✓' : '';
          const active = ch.id === curId ? 'active' : '';
          return `<a class="nav-link ${active}" href="${ch.file}">
            <span>${ch.num}. ${ch.title.split('：')[0]}</span>
            <span style="font-size:12px;color:var(--success);font-weight:800;">${done}</span>
          </a>`;
        }).join('');
        const sep = idx > 0 && st.track !== orderedStages[idx - 1].track
          ? '<hr style="border:none;border-top:1px dashed var(--border);margin:14px 4px;">' : '';
        return `${sep}<div class="side-title" style="margin-top:14px;">${st.name}</div>${rows}`;
      }).join('');
      sidebar.innerHTML = groupedHtml;
    }

    const footer = document.getElementById('chapter-footer');
    if (footer && curId) {
      const trackChapters = window.COURSE_CHAPTERS.filter(c => (c.stage.startsWith('p') ? 'devlog' : 'wiki') === curTrack);
      const idx = trackChapters.findIndex(c => c.id === curId);
      const prev = idx > 0 ? trackChapters[idx - 1] : null;
      const next = idx < trackChapters.length - 1 ? trackChapters[idx + 1] : null;
      const backHome = curTrack === 'devlog' ? '../index.html?track=devlog' : '../index.html';
      footer.className = 'article-footer';
      footer.innerHTML = `
        <div>${prev ? `<a class="btn" href="${prev.file}">← 上一篇：${prev.num}. ${prev.title.split('：')[0]}</a>` : `<a class="btn" href="${backHome}">← 返回专栏首页</a>`}</div>
        <button id="mark-done-btn" class="btn btn-primary" type="button" onclick="toggleDone('${curId}')">⬜ 标记本专题为已学完</button>
        <div>${next ? `<a class="btn" href="${next.file}">下一篇：${next.num}. ${next.title.split('：')[0]} →</a>` : `<a class="btn" href="${backHome}">${curTrack === 'devlog' ? '本阶段更新完毕 · 回专栏 →' : '全部学完 · 回首页 →'}</a>`}</div>
      `;
      renderDoneState(curId);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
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
      if (h.includes('.java')) return 'java';
      if (h.includes('pom.xml') || h.includes('.xml')) return 'xml';
      if (h.includes('.yml') || h.includes('.yaml')) return 'yaml';
      if (h.includes('.sql')) return 'sql';
      if (h.includes('powershell') || h.includes('bash') || h.includes('shell') || h.includes('curl')) return 'bash';
      const raw = pre.textContent.trim();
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
        const re = /(\/\*[\s\S]*?\*\/|\/\*.*$|\/\/.*$|"(?:\\.|[^"\\])*"|@[A-Za-z_]\w*|\b(?:package|import|public|private|protected|class|interface|enum|record|extends|implements|static|final|void|return|new|try|catch|finally|throw|throws|if|else|for|while|switch|case|default|boolean|int|long|char|byte|double|float|this|super|null|true|false|synchronized)\b|\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?[lLfFdD]?)\b|\b[A-Z][A-Za-z0-9_]*\b)/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('/*') && !tok.endsWith('*/')) {
            state.inBlock = true;
            out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('//') || tok.startsWith('/*')) {
            out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('"')) {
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
        const re = /(<!--[\s\S]*?-->|<\/?[A-Za-z_][\w:.-]*|\/?>|"[^"]*")/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('<!--')) out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('"')) out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('<')) out += '<span class="hl-tag">' + escHtml(tok) + '</span>';
          else out += '<span class="hl-tag">' + escHtml(tok) + '</span>';
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      if (lang === 'yaml') {
        const cIdx = line.indexOf('#');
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
        const re = /(#.*$|"[^"]*"|'[^']*'|\$[A-Za-z0-9_:]+|\.\\mvnw\.cmd|\b(?:java|mvn|docker|curl|git|echo|grep|exec)\b)/g;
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

    document.querySelectorAll('.code-wrap').forEach(wrap => {
      const btn = wrap.querySelector('.copy-btn');
      const code = wrap.querySelector('pre');
      const headSpan = wrap.querySelector('.code-head span');
      if (!code) return;
      const raw = code.textContent.replace(/\r\n/g, '\n').replace(/\n+$/, '');
      code.dataset.rawCode = raw;
      const lang = detectLang(code, headSpan ? headSpan.textContent : '');
      const state = { inBlock: false };
      const htmlLines = raw.split('\n').map((ln, idx) =>
        `<span class="code-line"><span class="line-no">${idx + 1}</span><span class="line-code">${hlLine(ln, lang, state)}</span></span>`
      ).join('');
      code.innerHTML = htmlLines;
      code.classList.add('hl-ready');
      if (!btn) return;
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(code.dataset.rawCode || code.innerText);
          btn.textContent = '已复制 ✓';
          setTimeout(() => (btn.textContent = '复制代码'), 1600);
        } catch {
          btn.textContent = '复制失败';
        }
      });
    });

    document.querySelectorAll('.qa-q').forEach(q => {
      q.addEventListener('click', () => {
        const card = q.closest('.qa-card');
        card.classList.toggle('open');
        const icon = q.querySelector('.qa-icon');
        if (icon) icon.textContent = card.classList.contains('open') ? '收起 ▲' : '看解析 ▼';
      });
    });
  });
})();
