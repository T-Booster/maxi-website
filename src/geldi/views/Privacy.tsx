import LegalPage from "@/geldi/components/LegalPage";
import { getCopy, merchant, seller, site, type Lang } from "@/geldi/lib/content";
import { bundleSalesOpen } from "@/geldi/lib/bundle-store";

function PrivacyEn() {
  const t = getCopy("en");
  return (
    <>
      <p>
        {seller.legalName
          ? `This page is operated by ${seller.legalName} on behalf of ${site.name}, and ${seller.legalName} is responsible for the personal data described here.`
          : `This page is operated on behalf of ${site.name}.`}{" "}
        This policy explains what information is collected when you use the page and how it is used.
      </p>
      <h2>What we collect</h2>
      <p>
        If you join the waitlist, the name and email address you provide are saved in FunFit&apos;s mailing list so we
        can tell you when programs launch. If you purchase a program, it is sold by {merchant.legalName} (
        {merchant.address}) and the payment is processed by Stripe, which handles your payment details under its own
        privacy policy and shares your name and email with {merchant.legalName} so your order can be delivered. Nobody
        here ever sees or stores your full card number.
      </p>
      {bundleSalesOpen() && (
        <p>
          If you buy the bundle ({t.bundle.name}), your email address and order details are also passed to FunFit so your
          FunFit account can be unlocked when you sign in with that email. Inside the app, FunFit&apos;s own privacy
          policy applies.
        </p>
      )}
      <h2>How we use it</h2>
      <p>
        To deliver what you asked for: launch updates, purchase receipts and access to your programs. We do not sell
        your information and we do not share it with anyone except the services needed to run the page and deliver your
        order.
      </p>
      <h2>Age</h2>
      <p>
        You must be 15 or older to join the waitlist, or have a parent or guardian&apos;s consent. If you are under 18,
        ask a parent or guardian before buying. If we learn we have collected details from someone under 15 without that
        consent, we will delete them.
      </p>
      <h2>Cookies and analytics</h2>
      <p>The page may use privacy-respecting analytics to understand overall traffic. No personal data is shared with advertisers.</p>
      <h2>Your rights</h2>
      <p>
        To unsubscribe, or to have your data corrected or deleted, email{" "}
        <a href={`mailto:${site.businessEmail}`}>{site.businessEmail}</a>. Once launch emails begin, every message will
        also carry an unsubscribe link. You can also complain to your data protection authority (in France, the CNIL).
      </p>
      <h2>Partner links</h2>
      <p>
        Links to YoungLA, Trenzone and FunFit lead to third-party sites and apps with their own policies. Discount codes
        may earn {site.firstName} a commission at no extra cost to you.
      </p>
    </>
  );
}

function PrivacyFr() {
  const t = getCopy("fr");
  return (
    <>
      <p>
        {seller.legalName
          ? `Cette page est exploitée par ${seller.legalName} pour le compte de ${site.name}, et ${seller.legalName} est responsable du traitement des données personnelles décrites ici.`
          : `Cette page est exploitée pour le compte de ${site.name}.`}{" "}
        Cette politique explique quelles informations sont collectées lorsque vous utilisez la page et comment elles sont
        utilisées.
      </p>
      <h2>Ce que nous collectons</h2>
      <p>
        Si vous vous inscrivez sur la liste d&apos;attente, le prénom et l&apos;adresse e-mail que vous indiquez sont
        enregistrés dans la liste de diffusion de FunFit afin de vous prévenir de la sortie des programmes. Si vous achetez
        un programme, il est vendu par {merchant.legalName} ({merchant.address}) et le paiement est traité par Stripe, qui
        gère vos données de paiement selon sa propre politique de confidentialité et transmet votre nom et votre e-mail à{" "}
        {merchant.legalName} pour que votre commande puisse vous être livrée. Personne ici ne voit ni ne conserve votre
        numéro de carte complet.
      </p>
      {bundleSalesOpen() && (
        <p>
          Si vous achetez le pack ({t.bundle.name}), votre adresse e-mail et les détails de votre commande sont aussi
          transmis à FunFit afin de débloquer votre compte FunFit lorsque vous vous connectez avec cet e-mail. Dans
          l&apos;app, c&apos;est la politique de confidentialité de FunFit qui s&apos;applique.
        </p>
      )}
      <h2>Comment nous les utilisons</h2>
      <p>
        Pour vous fournir ce que vous avez demandé : les annonces de sortie, les reçus d&apos;achat et l&apos;accès à vos
        programmes. Nous ne vendons pas vos informations et ne les partageons qu&apos;avec les services nécessaires au
        fonctionnement de la page et à la livraison de votre commande.
      </p>
      <h2>Âge</h2>
      <p>
        Vous devez avoir 15 ans ou plus pour vous inscrire sur la liste d&apos;attente, ou l&apos;accord d&apos;un parent
        ou d&apos;un tuteur. Si vous avez moins de 18 ans, demandez à un parent ou à un tuteur avant tout achat. Si nous
        apprenons avoir collecté les données d&apos;une personne de moins de 15 ans sans cet accord, nous les supprimerons.
      </p>
      <h2>Cookies et mesure d&apos;audience</h2>
      <p>
        La page peut utiliser une mesure d&apos;audience respectueuse de la vie privée pour comprendre la fréquentation
        globale. Aucune donnée personnelle n&apos;est partagée avec des annonceurs.
      </p>
      <h2>Vos droits</h2>
      <p>
        Pour vous désinscrire, ou pour faire corriger ou supprimer vos données, écrivez à{" "}
        <a href={`mailto:${site.businessEmail}`}>{site.businessEmail}</a>. Dès l&apos;envoi des premiers e-mails, chaque
        message contiendra aussi un lien de désinscription. Vous pouvez également adresser une réclamation à la CNIL
        (www.cnil.fr).
      </p>
      <h2>Liens partenaires</h2>
      <p>
        Les liens vers YoungLA, Trenzone et FunFit mènent à des sites et des apps tiers qui ont leurs propres politiques.
        Les codes de réduction peuvent rapporter une commission à {site.firstName}, sans surcoût pour vous.
      </p>
    </>
  );
}

export default function Privacy({ lang }: { lang: Lang }) {
  return (
    <LegalPage lang={lang} title={getCopy(lang).legal.privacyTitle}>
      {lang === "fr" ? <PrivacyFr /> : <PrivacyEn />}
    </LegalPage>
  );
}
