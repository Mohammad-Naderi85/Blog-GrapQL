import AuthorCard from "./AuthorCard";

const Authors = () => {
  return (
    <section className="mt-20 space-y-5">
      <h2 className="text-white text-center text-xl md:text-2xl font-semibold">
        نویسندگان
      </h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        <AuthorCard />
        <AuthorCard />
        <AuthorCard />
        <AuthorCard />
        <AuthorCard />
      </div>
    </section>
  );
};

export default Authors;
