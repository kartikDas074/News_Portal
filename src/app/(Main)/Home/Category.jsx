import Link from "next/link";

const Category = async ({ activeid }) => {
  const catagoryRes = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
    { cache: "no-store" }
  );

  const catgoryResponse = await catagoryRes.json();
  const catalist = await catgoryResponse.data.news_category;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 mt-[50px] select-none">
      {/* Heading */}
      <h1 className="text-2xl font-extrabold text-start mb-6 text-gray-800 tracking-tight flex items-center gap-2">
        <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
        All News Categories
      </h1>

      {/* Categories Wrapper */}
      <ul className="flex flex-wrap gap-[12px]">
        {catalist.map((res) => {
          const isActive = parseInt(activeid)  === parseInt(res.category_id);

          return (
            <Link key={res.category_id} href={`/CatagoryStore/${res.category_id}`}>
              <li
                className={`cursor-pointer rounded-xl px-5 py-3 text-center shadow-sm transition-all duration-200 font-semibold text-sm md:text-base
                  ${isActive
                    ? "bg-blue-600 text-white border border-blue-600 shadow-md shadow-blue-600/20 scale-105" 
                    : "border border-gray-200 bg-white text-gray-700 hover:shadow-md hover:-translate-y-0.5 hover:bg-blue-50/50 hover:text-blue-600 hover:border-blue-200" 
                  }`}
              >
                <span>
                  {res.category_name}
                </span>
              </li>
            </Link>
          );
        })}
      </ul>
    </div>
  );
};

export default Category;