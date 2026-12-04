var LIN_dialogOpen = false;
var LIN_state = "";

var LIN_interval = window.setInterval(() => {
   var invitationPending = document.getElementById('calendar-invitations-panel') != null
      && !document.getElementById('calendar-invitations-panel').hidden
      && document.getElementById('calendar-invitations-label') != null
      && document.getElementById('calendar-invitations-label').value.length > 0;

   var update = function () {
      LIN_state = document.getElementById('calendar-invitations-label')?.value || "";
      if (invitationPending) {
         LIN_popup(WL.extension.localeData.localizeMessage("lightninginvitationnotifier.invitations"), LIN_state);
         document.getElementById('status-lin-text').setAttribute('value', LIN_state);
      } else {
         document.getElementById('status-lin-text').removeAttribute('value');
	  }
   };

   // first invitation!
   if (invitationPending && !LIN_dialogOpen) {
      document.getElementById('calendar-invitations-label').click();
      LIN_dialogOpen = true;
      update();
      return;
   }

   // no more invitations
   if (!invitationPending) {
      LIN_dialogOpen = false;
      update();
      return;
   }

   // new additional invitation
   if (LIN_state != document.getElementById('calendar-invitations-label').value) {
      update();
      return;
   }
}, 5000)

function LIN_popup(title, text) {
   try {
      Components.classes['@mozilla.org/alerts-service;1']
         .getService(Components.interfaces.nsIAlertsService)
         .showAlertNotification(null, title, text, false, '', null);
   } catch (e) {
      // prevents runtime error on platforms that don't implement nsIAlertsService
   }
}


function onLoad(activatedWhileWindowOpen) {
   document.getElementById('status-bar').appendChild(window.MozXULElement.parseXULToFragment('<hbox id="status-lin" class="statusbarpanel-hbox" align="center"><image src="chrome://lightninginvitationnotifier/content/icon16x16.png"/><label id="status-lin-text"/></hbox>'));
}

function onUnload(deactivatedWhileWindowOpen) {
  window.clearInterval(LIN_interval);
  if (!deactivatedWhileWindowOpen) {
    return
  }
  var linStatus = document.getElementById('status-lin');
  if (linStatus != null) {
    linStatus.remove();
  }
}
