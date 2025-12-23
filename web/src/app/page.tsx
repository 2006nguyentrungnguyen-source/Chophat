import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Chào mừng đến với Shoply
          </h1>
          <p className="text-lg opacity-90">
            Nền tảng mua sắm trực tuyến – Lập trình Web Ứng dụng
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/shop"
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              Xem sản phẩm
            </Link>
            <Link
              href="/register"
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600"
            >
              Đăng ký
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
        <Feature icon="🛒" title="Giỏ hàng" desc="Quản lý sản phẩm dễ dàng" />
        <Feature icon="📦" title="Đơn hàng" desc="Theo dõi trạng thái đơn" />
        <Feature icon="🔐" title="Tài khoản" desc="Đăng nhập & đăng ký" />
        <Feature icon="⚙️" title="Admin CRUD" desc="Quản lý hệ thống" />
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6">
        © 2025 Shoply – Lập trình Web Ứng dụng
      </footer>
    </main>
  );
}

type FeatureProps = {
  icon: string;
  title: string;
  desc: string;
};

function Feature({ icon, title, desc }: FeatureProps) {
  return (
    <div className="p-6 rounded-xl shadow bg-white">
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-gray-500 text-sm">{desc}</p>
    </div>
  );
}


