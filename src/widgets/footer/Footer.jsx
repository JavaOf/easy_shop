import "./footer.scss";
import instagram from "../../shared/iconnetworks/ri_instagram-fill.svg";
import telegram from "../../shared/iconnetworks/streamline-logos_telegram-logo-1-block.svg";
import vk from "../../shared/iconnetworks/ri_vk-fill.svg";


const Footer = () => {
  return (
    <div className="footer">
      <div className="footer_top">
        <div className="footer_top_content">
          <a href="/" className="footer_top_content_h1"> <h1> EasyShop</h1> </a>

          <div className="footer_top_content_partners">
            <h2>Наши партнеры</h2>
            <a  href="#">Visa</a>
            <a href="#">Mastercard</a>
            <a href="#">PayPal</a>
            <a href="#">МИР</a>
          </div>

          <div className="footer_top_content_brends">
            <h2>Крупные бренды на сайте</h2>
            <a href="#">Nike</a>
            <a href="#">Apple</a>
            <a href="#">Samsung</a>
          </div>

          <div className="footer_top_content_networks">
            <h2>Наши соц.сети</h2>
            <div className="icons">
              <a href="#"><img src={instagram} alt="Instagram" /></a>
              <a href="#"><img src={telegram} alt="Telegram" /></a>
              <a href="#"><img src={vk} alt="VK" /></a>
            </div>
          </div>
        </div>

        <p className="footer_top_content_copyright">
          © 2025 EasyShop — ваш надежный онлайн-магазин. Все права защищены.
        </p>
      </div>
    </div>
  );
}

export default Footer;

