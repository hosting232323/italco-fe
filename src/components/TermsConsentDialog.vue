<template>
  <v-dialog
    :model-value="open"
    persistent
    max-width="560"
  >
    <v-card rounded="xl">
      <v-card-title class="text-wrap pt-5">
        Termini e condizioni d'uso
      </v-card-title>
      <v-card-text>
        <p class="mb-4">
          Per continuare a usare Hubstra, l'amministratore dell'attività deve accettare i Termini d'uso.
          Vale per tutta l'attività e viene registrato con la data e la versione dei Termini.
        </p>
        <v-checkbox
          v-model="terms"
          class="terms-check"
          density="compact"
          hide-details
        >
          <template #label>
            <span>
              Ho letto e accetto i
              <a
                href="/termini"
                target="_blank"
                rel="noopener"
                @click.stop
              >Termini e condizioni d'uso</a>
            </span>
          </template>
        </v-checkbox>
        <v-checkbox
          v-model="specificClauses"
          class="terms-check"
          density="compact"
          hide-details
        >
          <template #label>
            <span>
              Approvo specificamente le clausole elencate al
              <a
                href="/termini#approvazione-clausole"
                target="_blank"
                rel="noopener"
                @click.stop
              >punto 21</a>
              dei Termini (artt. 1341 e 1342 c.c.), tra cui limitazione di responsabilità, sospensione, modifiche, rinnovo, cessione e foro competente.
            </span>
          </template>
        </v-checkbox>
        <v-alert
          v-if="message"
          type="error"
          variant="tonal"
          density="compact"
          class="mt-3"
        >
          {{ message }}
        </v-alert>
      </v-card-text>
      <v-card-actions class="justify-end flex-wrap ga-2 pa-4">
        <v-btn
          prepend-icon="mdi-logout"
          text="Esci"
          variant="text"
          @click="logoutModule.logout(router)"
        />
        <v-btn
          text="Accetta e continua"
          variant="flat"
          :color="theme.current.value.primaryColor"
          :disabled="!terms || !specificClauses"
          :loading="loading"
          @click="accept"
        />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import logoutModule from '@/utils/logout';

import { useTheme } from 'vuetify';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { useTermsAcceptanceStore } from '@/stores/termsAcceptance';

const theme = useTheme();
const router = useRouter();
const userStore = useUserStore();
const termsStore = useTermsAcceptanceStore();
const { role } = storeToRefs(userStore);
const { accepted, message } = storeToRefs(termsStore);

const terms = ref(false);
const specificClauses = ref(false);
const loading = ref(false);
const checked = ref(false);

// Solo l'admin dell'attività: il super admin la gestisce da fuori e gli altri
// ruoli non accettano per conto dell'azienda.
const isAdmin = computed(() => role.value == 'Admin');
const open = computed(() => isAdmin.value && checked.value && !accepted.value);

const accept = () => {
  loading.value = true;
  termsStore.accept(() => {
    loading.value = false;
  });
};

onMounted(() => {
  if (isAdmin.value)
    termsStore.init(() => {
      checked.value = true;
    });
});
</script>

<style scoped>
/* Con il testo su più righe la casella resta in alto, all'altezza della prima riga. */
.terms-check :deep(.v-selection-control) {
  align-items: flex-start;
}
.terms-check :deep(.v-label) {
  align-items: flex-start;
}
</style>
