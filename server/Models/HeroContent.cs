namespace Doesta.Backend.Models;

public class HeroContent
{
    public string Title { get; set; } = "Yeni Nesil Otomasyonlarda Yeni Bir Çağ DOESTA İle Tanışın!";
    public string Description { get; set; } = "DOESTA olarak, yazılım ve otomasyonu birleştirerek işletmelere ve yaşam alanlarına akıllı çözümler sunuyoruz.";
    public string Phone { get; set; } = "+90 551 108 3014";
    public string YearsText { get; set; } = "Celebrating 2 years : 2023-2025";
    public string Address { get; set; } = "Sancaktepe - İstanbul";
    public string Email { get; set; } = "iletisim@doesta.net";
    public string HeroBadge { get; set; } = "Geleceğin Teknolojisi, Bugün.";
    public string FeaturesTitle { get; set; } = "Sınırları Zorlayan Teknolojiler";
    public string FeaturesDescription { get; set; } = "Sıradan olana değil, olağanüstü olana odaklanıyoruz. İşte size sunduğumuz ayrıcalıklı hizmetler.";
    public string ProjectsTitle { get; set; } = "Son Çalışmalarımız";
    public string ProjectsDescription { get; set; } = "Portföyümüz";
    public string BlogTitle { get; set; } = "Blog & Haberler";
    public string BlogDescription { get; set; } = "Teknoloji, tasarım ve dijital dünya hakkında son yazılarımız.";
    
    public string? VideoUrl { get; set; }
    public string? MenuJson { get; set; } // JSON string for menu structure
}
