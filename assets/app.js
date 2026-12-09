(function () {
  window.COURSE_STAGES = [
    { id: 'all', name: '全部 34 篇', track: 'all' },
    { id: 's0', name: '阶段〇：计算机基石', track: 'wiki' },
    { id: 's1', name: '阶段一：Java 核心与 JVM', track: 'wiki' },
    { id: 's2', name: '阶段二：Web、Spring 与设计模式', track: 'wiki' },
    { id: 's3', name: '阶段三：数据库与中间件', track: 'wiki' },
    { id: 's4', name: '阶段四：AI、商业架构与面经', track: 'wiki' },
    { id: 'p1', name: 'Stage 1：M1 工程骨架（01~07 课）', track: 'devlog' },
    { id: 'p2', name: 'Stage 2：Docker 与数据库（08~09 课）', track: 'devlog' },
    { id: 'p3', name: '🔥 Stage 3：M2+M8 试算、Aviator 与缓存三防（3 篇）', track: 'devlog' }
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

    // ============ 独立连载专栏：团购平台从 0 到 1 手把手教学（8 Stage · 43 课规划） ============
    // --- Stage 1：M1 零依赖工程骨架（第 01 ~ 07 课 · 已精修完结） ---
    {
      id: 'p00-roadmap',
      stage: 'p1',
      file: 'p00-roadmap-architecture.html',
      num: '第01课',
      badge: 'Stage 1 · 第 01 课',
      badgeClass: 'purple',
      title: '业务全貌与架构选型：为什么拆 7 个模块？从“大泥球”看懂真实工程分层',
      desc: '坏代码 vs 好代码真对照：用火锅拼团业务 + 餐馆分工图解讲透 7 模块依赖倒置、DTO/Domain/PO 边界、CQS 读写分离与 8 Stage 43 课全景路线图。',
      projectTag: '手把手教学 · Stage 1 第 01 课（附 4 道架构八股）',
      keywords: '教学 从0到1 导览 7模块 分工 餐馆比喻 依赖倒置 cqs dto po domain 贫血 充血 路线图 43课'
    },
    {
      id: 'p01b-env',
      stage: 'p1',
      file: 'p01b-env-setup.html',
      num: '第02课',
      badge: 'Stage 1 · 第 02 课',
      badgeClass: 'purple',
      title: '开发环境一次配齐：JDK 21、Maven Wrapper、国内镜像与 .gitignore',
      desc: '零红线环境起步：彻底排清 JAVA_HOME / IDEA SDK / Maven Runner JRE 三处开关、配阿里云 central 镜像、认识 mvnw 零 Lombok 约定与工业级 .gitignore。',
      projectTag: '手把手教学 · Stage 1 第 02 课（附 3 道基础八股）',
      keywords: 'jdk21 java_home idea sdk mvnw settings.xml 阿里云镜像 gitignore git 误提交 补救'
    },
    {
      id: 'p01-scaffold',
      stage: 'p1',
      file: 'p01-m1-scaffold-archunit.html',
      num: '第03课',
      badge: 'Stage 1 · 第 03 课',
      badgeClass: 'purple',
      title: '手建 7 模块 Maven 父子工程：BOM 版本锁、最小依赖与编译期架构墙',
      desc: '严格按 M1 零外部中间件增量节奏：吃透聚合 vs 继承、BOM 价目表、-parameters 字节码属性、零运行时依赖的 types 与 failsafe 测试隔离，跑通首次编译。',
      projectTag: '手把手教学 · Stage 1 第 03 课（附 4 道 Maven 八股）',
      keywords: 'maven 父子工程 pom bom dependencyManagement parameters failsafe 冲突仲裁 scope 生命周期'
    },
    {
      id: 'p03-types',
      stage: 'p1',
      file: 'p03-common-types.html',
      num: '第04课',
      badge: 'Stage 1 · 第 04 课',
      badgeClass: 'purple',
      title: '编写 groupbuy-types 公共基座：统一响应、32 分段错误码、零堆栈异常与 LogsTest',
      desc: '100% 对齐仓库源码：Constants / Response record / 32 个错误码 / 4 构造器 AppException / Logs SEC-10 清洗与 JUnit 5 LogsTest，补齐泛型/record/enum/异常体系基础。',
      projectTag: '手把手教学 · Stage 1 第 04 课（附 4 道 Java 基础八股）',
      keywords: 'types constants response 泛型 静态泛型 record responsecode 32错误码 enum appexception fillinstacktrace logs logstest junit5'
    },
    {
      id: 'p04-first-api',
      stage: 'p1',
      file: 'p04-first-api-traceid.html',
      num: '第05课',
      badge: 'Stage 1 · 第 05 课',
      badgeClass: 'purple',
      title: '写通第一个穿层接口：/ping 与 /info、Spring IoC 装配与构造器注入',
      desc: '零数据库启动点亮第一个 JSON 接口：Application + M1 yml + ServiceInfoDTO→SystemService→ServiceInfoQryExe→SystemController，讲透构造器注入、DateTimeFormatter 与 SERVER__PORT 排雷。',
      projectTag: '手把手教学 · Stage 1 第 05 课（附 4 道 Spring 八股）',
      keywords: 'application ping info systemcontroller serviceinfoqryexe systemservice 构造器注入 autowired 自动装配 datetimeformatter server__port'
    },
    {
      id: 'p04b-trace-ex',
      stage: 'p1',
      file: 'p04b-traceid-logging-exception.html',
      num: '第06课',
      badge: 'Stage 1 · 第 06 课',
      badgeClass: 'purple',
      title: '全链路追踪、Logback 日志落盘、全局异常翻译与 MockMvc 自动化验收',
      desc: '装齐生产级三件套：TraceIdFilter（Java 16 instanceof 模式匹配 + MDC）、logback-spring.xml 三路滚动日志、7 路 GlobalExceptionHandler（含 404 陷阱）与 SystemEndpointTest。',
      projectTag: '手把手教学 · Stage 1 第 06 课（附 4 道 Web/并发八股）',
      keywords: 'traceidfilter filter interceptor aop slf4j logback mdc threadlocal 内存泄漏 虚拟线程 globalexceptionhandler 404 mockmvc mockitobean'
    },
    {
      id: 'p05-archunit',
      stage: 'p1',
      file: 'p05-archunit-guard.html',
      num: '第07课',
      badge: 'Stage 1 · 第 07 课（收官）',
      badgeClass: 'purple',
      title: '给架构装上自动警报：ArchUnit 7 条铁律、红灯实验与测试金字塔',
      desc: 'Stage 1 收官：100% 真实 ArchitectureTest 7 条规则、M1 空包 allowEmptyShould 陷阱、30 秒红灯违规实验、ASM 字节码常量池原理与为什么禁 H2 用 Testcontainers。',
      projectTag: '手把手教学 · Stage 1 第 07 课（附 4 道工程测试八股）',
      keywords: 'archunit asm 常量池 allowEmptyShould 测试金字塔 testcontainers h2 solid architecturetest'
    },

    // --- Stage 2：Docker、配置调优与数据库基线（第 08 ~ 12 课 · 持续精修中） ---
    {
      id: 'p06-docker',
      stage: 'p2',
      file: 'p06-docker-middleware.html',
      num: '第08课',
      badge: 'Stage 2 · 第 08 课',
      badgeClass: 'purple',
      title: '搭好本地运行环境：Docker Compose 7 服务、WSL2 入门与容器网络避坑',
      desc: '完整还原真实 docker-compose.yml（Nacos 3 Identity 变量、XXL-JOB /bin/bash 探活、mysql/init 与 prometheus.yml），含端口冲突与 up -d --wait 运维手册。',
      projectTag: '手把手教学 · Stage 2 第 08 课：Docker 7 容器集群',
      keywords: 'docker compose wsl2 端口映射 mysql redis rabbitmq nacos3 xxl-job prometheus grafana healthy down -v'
    },
    {
      id: 'p02-infra-db',
      stage: 'p2',
      file: 'p07-infra-docker-flyway.html',
      num: '第09课',
      badge: 'Stage 2 · 第 09 课',
      badgeClass: 'purple',
      title: '连上数据库与自动建表：三态完整配置、库表设计基石与 Flyway V1 18 张表',
      desc: '读懂三态环境配置、金额字段、价格快照、Outbox 和限购守卫表，并用隔离数据库核对 Flyway 迁移历史与 18 张业务表结构。',
      projectTag: '手把手教学 · Stage 2 第 09 课：配置调优 + V1 18 表',
      keywords: 'application.yml dev prod sec-4 allow-body-identity hikaricp accept-count decimal 价格快照 flyway v1 18张表 participation_guard outbox'
    },

    // --- Stage 3：M2 + M8 营销试算、Aviator 沙箱与 Redis 缓存三防（方案1 深度源码精讲） ---
    {
      id: 'p10-m2-trial',
      stage: 'p3',
      file: 'p10-m2-trial-chain-domain.html',
      num: 'M2-上',
      badge: 'Stage 3 · M2 试算心脏',
      badgeClass: 'rose',
      title: 'M2 营销试算心脏：一次聚合快照、4 节责任链成本排序与 Sentinel 入口限流',
      desc: '跳过入门科普直插真实源码：TrialQryExe 一次聚合快照砍 66% Redis RTT、4 节责任链按 I/O 成本短路、应用边界二次校验、异常表达式回退原价与 Sentinel 200 QPS 实测。',
      projectTag: '核心源码精讲 · TrialQryExe + 4×TrialRule + Sentinel',
      keywords: 'm2 试算 trialqryexe trialcontext 聚合快照 责任链 order 成本排序 activitytimerule crowdtagrule takelimitrule discountcalcrule sentinel 9003'
    },
    {
      id: 'p11-m2-aviator',
      stage: 'p3',
      file: 'p11-m2-discount-aviator-m8.html',
      num: 'M2-中',
      badge: 'Stage 3 · 规则引擎与 M8',
      badgeClass: 'rose',
      title: '优惠决策引擎与 M8 零发版扩展：模板策略工厂、Aviator 防 RCE 沙箱与“假 PASS”复盘',
      desc: '拆解 BaseDiscountStrategy 双向价格护栏、EnumMap 自动注册工厂、Aviator 禁 RCE 沙箱 + JFR 压测 cached=true 救命修复、M8 0代码改规则与 96 行阶梯满减实测及“假 PASS”测试复盘。',
      projectTag: '核心源码精讲 · 策略工厂 + Aviator 沙箱 + M8 实测',
      keywords: 'm2 m8 策略模式 模板方法 enummap basediscountstrategy aviator 沙箱 rce cached jfr metaspace 阶梯满减 零发版 假pass'
    },
    {
      id: 'p12-m2-cache',
      stage: 'p3',
      file: 'p12-m2-cache-three-guards-bitmap.html',
      num: 'M2-下',
      badge: 'Stage 3 · 缓存与位图分片',
      badgeClass: 'rose',
      title: 'Redis 缓存三防、人群位图 640MB→2MB 高位分片与 Redis 断连降级自愈实录',
      desc: '逐行深挖 ActivityRepositoryImpl + CrowdBitmapCoord：P1-06 首次 GET 断连回源与锁释放隔离、脏 JSON 自愈、高位分片压爆 640MB 大 Key 到 2MB、双 TTL 错峰、afterCommit 删缓存与 Redisson 3.41 栈溢出踩坑。',
      projectTag: '核心源码精讲 · ActivityRepositoryImpl + CrowdBitmapCoord + P1-06',
      keywords: 'm2 缓存三防 穿透 击穿 雪崩 脏缓存自愈 p1-06 降级 bitmap 位图分片 crowdbitmapcoord 640mb 2mb pipeline aftercommit redisson 3.41 stackoverflow'
    }
  ];

  window.DESIGN_READER_PAGES = [
    { num: '读本 01', group: '跑通现有项目', file: '01-start.html', title: '从 Controller 跟到 JSON', desc: '首次跑通 Java 接口，沿着 /ping 与 /info 认识 7 模块调用链。', keywords: '设计读本 controller json ping info 七个模块 mockmvc' },
    { num: '读本 02', group: '跑通现有项目', file: '01b-environment.html', title: '配好环境，读懂数据库变更', desc: '定位启动错误，查 Flyway 迁移历史和 MySQL 实际表结构。', keywords: '设计读本 环境 docker flyway mysql 表结构' },
    { num: '读本 03', group: '跑通现有项目', file: '02-trade.html', title: '试算与锁单', desc: '分清 Redis 缓存、MySQL 库存、订单和预占各自管什么。', keywords: '设计读本 试算 锁单 redis 库存 订单 预占' },
    { num: '读本 04', group: '跑通现有项目', file: '02b-payment.html', title: '模拟支付、成团与发券', desc: '沿着支付回调、Outbox、RabbitMQ 与消费幂等跟完正向闭环。', keywords: '设计读本 支付 回调 成团 outbox rabbitmq 发券 幂等' },
    { num: '读本 05', group: '实现 v3.1 履约升级', file: '03-fulfillment.html', title: '让一笔订单发出三张券', desc: '以“100 元 3 张券”为例：按整数分摊与末行尾差把金额随券存下来。', keywords: '设计读本 v3.1 券包 三张券 100元 分摊 尾差 整数分' },
    { num: '读本 06', group: '实现 v3.1 履约升级', file: '03b-redeem.html', title: '扫码、记账与反核销', desc: '画清同事务同步记账边界，测试并发核销互斥与 60m 冷静期撤销。', keywords: '设计读本 v3.1 扫码 核销 同步记账 反核销 冷静期 冲正' },
    { num: '读本 07', group: '实现 v3.1 履约升级', file: '03c-refund.html', title: '部分退款与异常恢复', desc: '用原退款号查单，理解退款六状态机与防重复打款三条写入防线。', keywords: '设计读本 v3.1 部分退款 六状态 异常恢复 幂等 查单' },
    { num: '读本 08', group: '门店出账、对账与发布', file: '04-settlement.html', title: '算清门店该收多少钱', desc: '从服务费算到跨日游标批次出账，再做全库资金守恒核验。', keywords: '设计读本 v3.1 清结算 门店日结 服务费 游标 资金守恒' },
    { num: '读本 09', group: '门店出账、对账与发布', file: '04b-reconcile.html', title: '对账差异怎么发现和处理', desc: '构造模拟渠道账单，精准抓出漏记长款、重复短款与差一分钱。', keywords: '设计读本 v3.1 对账 双向对账 长款 短款 差异' },
    { num: '读本 10', group: '门店出账、对账与发布', file: '05-merchant.html', title: '从商家建活动到 AI 草稿', desc: '理解门店授权隔离、发布快照与 AI Copilot 人工确认流。', keywords: '设计读本 商家 门店 活动 ai copilot 草稿 授权' },
    { num: '读本 11', group: '门店出账、对账与发布', file: '06-review.html', title: '从测试到项目复盘', desc: '按验收清单端到端演示，并回答关于库存、消息、核销与退款的追问。', keywords: '设计读本 测试 验收 复盘 面试追问 演示' }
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
    const curTrack = curObj ? (curObj.stage.startsWith('p') ? 'devlog' : 'wiki') : 'wiki';

    if (topbar) {
      const prefix = isChapter ? '../' : '';
      const params = new URLSearchParams(window.location.search);
      const urlTrack = params.get('track') || '';
      const activeHome = !isChapter && !urlTrack ? 'active' : '';
      const activeDevlog = (isChapter && curTrack === 'devlog') || (!isChapter && urlTrack === 'devlog') ? 'active' : '';
      const activeWiki = (isChapter && curTrack === 'wiki') || (!isChapter && urlTrack === 'wiki') ? 'active' : '';
      topbar.className = 'topbar';
      topbar.innerHTML = `
        <a class="brand" href="${homeHref}">
          <span class="brand-logo">学</span>
          <span>团购项目 &amp; Java 知识库</span>
        </a>
        <nav class="topbar-nav" aria-label="全站主导航">
          <a class="topbar-link ${activeHome}" href="${prefix}index.html">首页</a>
          <a class="topbar-link ${activeDevlog}" href="${prefix}index.html?track=devlog">项目源码精讲</a>
          <a class="topbar-link" href="${prefix}project-design/index.html">项目设计读本</a>
          <a class="topbar-link ${activeWiki}" href="${prefix}index.html?track=wiki">技术百科八股</a>
        </nav>
        <div class="topbar-actions">
          <button class="btn" id="theme-toggle" type="button" onclick="toggleTheme()">🌙 夜间模式</button>
        </div>
      `;
    }

    const sidebar = document.getElementById('site-sidebar');
    if (sidebar) {
      const trackStages = window.COURSE_STAGES.filter(s => s.id !== 'all' && s.track === curTrack);
      const groupedHtml = trackStages.map(st => {
        const items = window.COURSE_CHAPTERS.filter(c => c.stage === st.id);
        const rows = items.map(ch => {
          const done = localStorage.getItem('study_done_' + ch.id) === '1' ? '✓' : '';
          const active = ch.id === curId ? 'active' : '';
          return `<a class="nav-link ${active}" href="${ch.file}">
            <span>${ch.num}. ${ch.title.split('：')[0]}</span>
            <span style="font-size:12px;color:var(--success);font-weight:800;">${done}</span>
          </a>`;
        }).join('');
        return `<div class="side-title" style="margin-top:14px;">${st.name}</div>${rows}`;
      }).join('');
      const otherLinks = curTrack === 'devlog'
        ? `<a href="../project-design/index.html">📖 切换到：团购项目设计读本 (11 篇)</a>
           <a href="../index.html?track=wiki">📚 切换到：技术百科与八股 (22 篇)</a>`
        : `<a href="../index.html?track=devlog">🔥 切换到：项目源码精讲 (12 篇)</a>
           <a href="../project-design/index.html">📖 切换到：团购项目设计读本 (11 篇)</a>`;
      sidebar.innerHTML = groupedHtml + `<div class="sidebar-switch">${otherLinks}</div>`;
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
      return lineHtml.replace(/([①②③④⑤⑥⑦⑧⑨⑩])/g, '<span class="code-callout">$1</span>');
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
