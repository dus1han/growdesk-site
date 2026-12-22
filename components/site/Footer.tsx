import { site } from "@/lib/site";
import { Brand } from "./Brand";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            <Brand />
            <p>{site.tagline}</p>
          </div>
          <div>
            <h4>Product</h4>
            <a href="#modules">Modules</a>
            <a href="#ai">GrowDesk AI</a>
            <a href="#pricing">Pricing</a>
            <a href="#trial" data-trial>
              Book a free trial
            </a>
          </div>
          <div>
            <h4>Help</h4>
            <a href="#faq">FAQ</a>
            <a href="#how">How it works</a>
            <a href="#trial" data-trial>
              Contact us
            </a>
          </div>
        </div>
        <div className="fbottom">
          <span>© {new Date().getFullYear()} GrowDesk. All rights reserved.</span>
          <span>Connected with Growchat</span>
        </div>
      </div>
    </footer>
  );
}
