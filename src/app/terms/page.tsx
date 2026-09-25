import { siteConfig } from "@/data/config";

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
        <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>
        
        <section className="space-y-8 text-muted-foreground">
          <p>
            Please read these terms and conditions carefully before engaging {siteConfig.name} for any project or service.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Payment Terms</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>30% advance payment</strong> is required before the start of any project.</li>
              <li>The remaining <strong>70% payment</strong> is due upon project completion and before final handover.</li>
              <li>All payments are non-refundable once development work has commenced.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Customer Support & Maintenance</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>1 month of free customer service, support, and maintenance</strong> is included with every project after launch.</li>
              <li>This includes bug fixes, minor content updates, and technical support.</li>
              <li>After the free support period, ongoing maintenance can be arranged at an additional cost.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Hosting & Domain</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>No hosting or domain charges are included</strong> in any project package.</li>
              <li>The client is responsible for purchasing and managing their own hosting and domain.</li>
              <li>{siteConfig.name} can provide guidance and recommendations for selecting appropriate hosting and domain providers.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Project Scope & Revisions</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>The project scope will be defined and agreed upon before development begins.</li>
              <li>Significant changes to the scope after development has started may incur additional charges.</li>
              <li>A reasonable number of design revisions are included within the agreed scope.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Intellectual Property</h2>
            <p>
              Upon full payment, all custom code and design assets created specifically for your project will be transferred to you. {siteConfig.name} reserves the right to showcase the completed project in its portfolio unless otherwise agreed in writing.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Communication & Timelines</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Project timelines are estimates and may vary depending on complexity, feedback turnaround, and scope changes.</li>
              <li>Delays caused by late client feedback or content delivery may extend the project timeline.</li>
              <li>Regular progress updates will be provided throughout the development process.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Limitation of Liability</h2>
            <p>
              {siteConfig.name} shall not be held liable for any indirect, incidental, special, consequential, or punitive damages resulting from the use or inability to use the delivered product. Our total liability shall not exceed the total amount paid for the project.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Acceptance of Terms</h2>
            <p>
              By submitting a project request or engaging {siteConfig.name} for any service, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Changes to Terms</h2>
            <p>
              We reserve the right to modify or replace these Terms at any time. It is the client's responsibility to review these Terms periodically for changes.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">10. Contact</h2>
            <p>
              If you have any questions about these Terms & Conditions, please contact us at{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-foreground underline hover:text-primary transition-colors">
                {siteConfig.contact.email}
              </a>.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
