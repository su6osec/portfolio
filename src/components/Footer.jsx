export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div className="wrap foot-wrap mx-auto w-full">
        <div className="foot flex flex-wrap justify-between font-mono uppercase">
          <p>© {new Date().getFullYear()} Deepanshu Chauhan · Bengaluru, India</p>
          <p>
            <a href="/Resume.pdf" target="_blank" rel="noopener">Resume ↗</a>
            {'  ·  '}
            <a href="#top">Back to top ↑</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
