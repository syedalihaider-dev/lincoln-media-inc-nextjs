import Button from "@/components/Common/Button";
import { siteConfig } from "@/config/site";

/*
 * The site's two call-to-action types, as the studio button (Common/Button) — same look, hover flood,
 * letter roll and disc as every other button. Neither is a client component itself, so server
 * components can use them without becoming client components.
 *
 *  <StartButton>Start your app project</StartButton>   → the existing inquiry form (/contact-us#contact-form)
 *  <ChatButton>Discuss your app idea</ChatButton>       → opens the Zendesk chat window
 *
 * ChatButton is a plain <button data-chat>; the one delegated listener in Common/Chat/ZendeskChat
 * (root layout) opens the chat for it — on every page, whatever rendered it.
 */
export const CONTACT_FORM = siteConfig.routes.contactForm;

export function StartButton({ children = "Get started", ...rest }) {
  return <Button href={CONTACT_FORM} {...rest}>{children}</Button>;
}

export function ChatButton({ children = "Live chat", action = "open", variant = "outline", icon = "chat", ...rest }) {
  return <Button variant={variant} icon={icon} data-chat={action} aria-haspopup="dialog" {...rest}>{children}</Button>;
}
