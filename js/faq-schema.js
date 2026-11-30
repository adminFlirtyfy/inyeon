/* Builds FAQPage JSON-LD from the visible .faq-item blocks, so markup never drifts from the page. */
(function(){
  var items=[].slice.call(document.querySelectorAll('.faq-item')).map(function(d){
    var q=d.querySelector('summary'),a=d.querySelector('.answer');
    if(!q||!a)return null;
    var qt=q.firstChild.textContent.trim();
    return {"@type":"Question","name":qt,"acceptedAnswer":{"@type":"Answer","text":a.textContent.trim()}};
  }).filter(Boolean);
  if(!items.length)return;
  var s=document.createElement('script');s.type='application/ld+json';
  s.text=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":items});
  document.head.appendChild(s);
})();
