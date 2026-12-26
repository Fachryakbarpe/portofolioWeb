export const content = {
  id: {
    nav: {
      about: 'Tentang',
      projects: 'Proyek',
      techStack: 'Teknologi',
      experience: 'Pengalaman',
      contact: 'Kontak',
    },
    hero: {
      badge: 'Tersedia untuk Magang & Kolaborasi',
      greeting: 'Halo, saya Fachry Akbar',
      role: 'Full-Stack Developer',
      tagline:
        'Membangun aplikasi web dari hulu ke hilir, mulai dari antarmuka modern dan responsif hingga arsitektur API dan database yang terstruktur.',
      ctaProjects: 'Lihat Proyek',
      ctaCv: 'Unduh CV',
    },
    about: {
      title: 'Tentang Saya',
      paragraphs: [
        'Saya adalah mahasiswa Informatika di UPN "Veteran" Jawa Timur sekaligus peserta program Asah Dicoding 2026 (AI Full-Stack Developer).',
        'Bagi saya, membangun aplikasi web bukan sekadar memastikan fitur berjalan dengan baik, tetapi juga merancang sistem yang rapi, aman, dan mudah dikembangkan di masa depan. Saya senang bekerja di seluruh bagian aplikasi, mulai dari antarmuka yang nyaman digunakan hingga pengelolaan logika dan data di balik layar.',
      ],
    },
    projects: {
      title: 'Proyek Pilihan',
      highlightLabel: 'Fokus Utama',
      items: [
        {
          id: 'mang-dindin',
          title: 'Sistem Manajemen Inventaris & Keuangan Mang Dindin Bakery',
          description:
            'Aplikasi web full stack yang dibangun untuk membantu operasional harian usaha toko roti dalam mengelola stok barang, mencatat produk, serta memantau laporan keuangan secara terpusat. Dilengkapi dengan sistem autentikasi aman untuk pengelola serta integrasi fitur AI guna membantu pembuatan konten promosi.',
          highlight:
            'Perancangan skema database relasional, manajemen hak akses berbasis peran, dan integrasi antarmuka yang mudah digunakan oleh pemilik usaha.',
          tech: ['React', 'Express.js', 'Prisma ORM', 'PostgreSQL', 'JWT'],
          githubUrl: 'https://github.com/',
          demoUrl: '',
        },
        {
          id: 'notes-app',
          title: 'Aplikasi Catatan Full Stack',
          description:
            'Platform pencatatan berbasis web yang mencakup pengembangan menyeluruh dari sisi antarmuka hingga server. Pengguna dapat membuat, mengelola, mengarsipkan, serta mencari catatan dengan cepat melalui sinkronisasi data secara langsung ke database.',
          highlight:
            'Pembangunan API yang terstruktur, penyimpanan data persisten menggunakan PostgreSQL, serta proses deployment aplikasi ke infrastruktur cloud AWS.',
          tech: ['React', 'Node.js', 'PostgreSQL', 'AWS EC2', 'AWS RDS'],
          githubUrl: 'https://github.com/',
          demoUrl: '',
        },
        {
          id: 'openjob-api',
          title: 'Openjob API v1',
          description:
            'Layanan backend berupa RESTful API untuk platform portal lowongan kerja. Dirancang dengan arsitektur yang mengutamakan performa, keamanan autentikasi, dan kemampuan sistem dalam menangani proses berat di latar belakang secara efisien.',
          highlight:
            'Penerapan caching untuk mempercepat waktu respons, sistem antrean pesan untuk tugas asinkron, serta pengelolaan relasi data yang rapi.',
          tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'RabbitMQ'],
          githubUrl: 'https://github.com/',
          demoUrl: '',
        },
        {
          id: 'yamaha-ecatalog',
          title: 'E-Catalog Sepeda Motor Yamaha',
          description:
            'Aplikasi web katalog digital untuk menampilkan daftar produk sepeda motor beserta informasi detailnya. Dibangun dengan fitur pengelolaan data yang lengkap sehingga memudahkan pembaruan stok maupun spesifikasi produk melalui panel khusus.',
          highlight:
            'Operasi pengelolaan data (CRUD) yang terintegrasi dengan database MySQL serta notifikasi interaktif yang meningkatkan kenyamanan pengguna.',
          tech: ['PHP', 'MySQL', 'JavaScript', 'SweetAlert2'],
          githubUrl: 'https://github.com/',
          demoUrl: '',
        },
      ],
    },
    techStack: {
      title: 'Teknologi & Alat',
      groups: {
        backend: 'Backend & Database',
        frontend: 'Frontend',
        tools: 'DevOps & Alat',
      },
    },
    experience: {
      title: 'Pengalaman & Sertifikasi',
      expHeading: 'Pengalaman',
      certHeading: 'Sertifikasi',
      verifyLabel: 'Lihat Kredensial',
      items: [
        {
          period: 'Agustus 2026 sampai Januari 2027',
          role: 'AI Full Stack Developer (Studi Independen)',
          org: 'Program Asah Dicoding 2026',
          description:
            'Mengikuti program pengembangan intensif yang mencakup pembelajaran menyeluruh dari sisi antarmuka hingga server. Menyelesaikan berbagai proyek berbasis web, mulai dari aplikasi JavaScript interaktif, Single Page Application dengan React, hingga layanan backend terintegrasi PostgreSQL yang di deploy ke layanan cloud AWS.',
        },
        {
          period: 'Oktober 2026 sampai Desember 2026',
          role: 'Full Stack Developer',
          org: 'Proyek Capstone Tim A26-CS107 (Mang Dindin Bakery)',
          description:
            'Berkolaborasi dalam tim untuk merancang dan membangun aplikasi web manajemen inventaris serta keuangan bagi usaha toko roti. Bertanggung jawab dalam pengembangan fitur full stack menggunakan React, Express.js, Prisma ORM, dan PostgreSQL, mulai dari perancangan skema database, sistem autentikasi, hingga integrasi antarmuka.',
        },
      ],
      certifications: [
        {
          title: 'Back End Developer dengan PostgreSQL & AWS',
          issuer: 'Dicoding Indonesia',
          date: 'Desember 2026',
          url: '',
        },
        {
          title: 'Openjob API v1 (Back End Application)',
          issuer: 'Dicoding Indonesia',
          date: 'Desember 2026',
          url: '',
        },
        {
          title: 'Belajar Membuat Aplikasi Web dengan React',
          issuer: 'Dicoding Indonesia',
          date: 'Desember 2026',
          url: '',
        },
        {
          title: 'Belajar Dasar Pemrograman JavaScript',
          issuer: 'Dicoding Indonesia',
          date: 'Desember 2026',
          url: '',
        },
      ],
    },
    contact: {
      title: 'Mari Berkolaborasi',
      text: 'Tertarik untuk berdiskusi? Silakan hubungi saya melalui tautan di bawah ini.',
      copyright: 'Dibangun oleh Fachry Akbar',
    },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      techStack: 'Tech Stack',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      badge: 'Open for Internships & Collaboration',
      greeting: "Hi, I'm Fachry Akbar",
      role: 'Full-Stack Developer',
      tagline:
        'Building end to end web applications, from modern and responsive user interfaces to well structured APIs and databases.',
      ctaProjects: 'View Projects',
      ctaCv: 'Download CV',
    },
    about: {
      title: 'About Me',
      paragraphs: [
        'I am an Informatics student at UPN "Veteran" Jawa Timur and a participant in the Asah Dicoding 2026 (AI Full-Stack Developer) program.',
        'To me, building web applications is not just about making features work properly, but about designing systems that are clean, secure, and easy to grow over time. I enjoy working across the entire application, from crafting comfortable user interfaces to managing the logic and data behind the scenes.',
      ],
    },
    projects: {
      title: 'Featured Projects',
      highlightLabel: 'Key Highlights',
      items: [
        {
          id: 'mang-dindin',
          title: 'Mang Dindin Bakery Inventory & Finance Management System',
          description:
            'A full stack web application built to assist daily bakery operations in managing inventory, recording products, and monitoring financial reports from one central place. Equipped with secure authentication for administrators and AI integration to help generate promotional content.',
          highlight:
            'Relational database schema design, role based access control, and an intuitive user interface tailored for business owners.',
          tech: ['React', 'Express.js', 'Prisma ORM', 'PostgreSQL', 'JWT'],
          githubUrl: 'https://github.com/',
          demoUrl: '',
        },
        {
          id: 'notes-app',
          title: 'Full Stack Notes App',
          description:
            'A web based note taking platform covering end to end development from the user interface to the server. Users can create, organize, archive, and search notes seamlessly with real time data synchronization to the database.',
          highlight:
            'Well structured API development, persistent data storage using PostgreSQL, and application deployment to AWS cloud infrastructure.',
          tech: ['React', 'Node.js', 'PostgreSQL', 'AWS EC2', 'AWS RDS'],
          githubUrl: 'https://github.com/',
          demoUrl: '',
        },
        {
          id: 'openjob-api',
          title: 'Openjob API v1',
          description:
            'A backend RESTful API service designed for a job portal platform. Built with an architecture that prioritizes performance, secure authentication, and the ability to handle heavy background processes efficiently.',
          highlight:
            'Caching implementation to speed up response times, message queuing for asynchronous tasks, and clean relational data management.',
          tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'RabbitMQ'],
          githubUrl: 'https://github.com/',
          demoUrl: '',
        },
        {
          id: 'yamaha-ecatalog',
          title: 'Yamaha Motorcycle E-Catalog',
          description:
            'A digital web catalog application created to showcase motorcycle products along with their detailed specifications. Built with comprehensive data management features to make updating stock and product details easy through a dedicated panel.',
          highlight:
            'Full data management operations (CRUD) integrated with a MySQL database and interactive notifications for a better user experience.',
          tech: ['PHP', 'MySQL', 'JavaScript', 'SweetAlert2'],
          githubUrl: 'https://github.com/',
          demoUrl: '',
        },
      ],
    },
    techStack: {
      title: 'Tech Stack & Tools',
      groups: {
        backend: 'Backend & Database',
        frontend: 'Frontend',
        tools: 'DevOps & Tools',
      },
    },
    experience: {
      title: 'Experience & Certifications',
      expHeading: 'Experience',
      certHeading: 'Certifications',
      verifyLabel: 'View Credential',
      items: [
        {
          period: 'August 2026 to January 2027',
          role: 'AI Full Stack Developer (Independent Study)',
          org: 'Asah Dicoding 2026 Program',
          description:
            'Participated in an intensive development program covering end to end learning from the user interface to the server. Completed various web based projects ranging from interactive JavaScript applications and React Single Page Applications to PostgreSQL integrated backend services deployed on AWS cloud.',
        },
        {
          period: 'October 2026 to December 2026',
          role: 'Full Stack Developer',
          org: 'Capstone Team A26-CS107 (Mang Dindin Bakery)',
          description:
            'Collaborated in a team to design and build an inventory and finance management web application for a bakery business. Responsible for developing full stack features using React, Express.js, Prisma ORM, and PostgreSQL, covering database schema design, authentication systems, and interface integration.',
        },
      ],
      certifications: [
        {
          title: 'Back End Developer dengan PostgreSQL & AWS',
          issuer: 'Dicoding Indonesia',
          date: 'December 2026',
          url: '',
        },
        {
          title: 'Openjob API v1 (Back End Application)',
          issuer: 'Dicoding Indonesia',
          date: 'December 2026',
          url: '',
        },
        {
          title: 'Belajar Membuat Aplikasi Web dengan React',
          issuer: 'Dicoding Indonesia',
          date: 'December 2026',
          url: '',
        },
        {
          title: 'Belajar Dasar Pemrograman JavaScript',
          issuer: 'Dicoding Indonesia',
          date: 'December 2026',
          url: '',
        },
      ],
    },
    contact: {
      title: "Let's Connect",
      text: 'Interested in having a discussion? Please reach out to me through the links below.',
      copyright: 'Built by Fachry Akbar',
    },
  },
};