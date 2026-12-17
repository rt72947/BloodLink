package bloodlink.application.dhuresit;

import bloodlink.domain.dhuruesit.KoordinimiDhuruesve;
import bloodlink.domain.dhuruesit.TerminiDhurimit;

public interface IKoordinimiDhuruesve {
    KoordinimiDhuruesve koordinoDhuruesin(Long dhuruesiId, Long kerkesaId);
    KoordinimiDhuruesve perditesoPergjigjen(Long koordinimiId, boolean konfirmuar);
    TerminiDhurimit caktoTerminin(TerminiDhurimit termini);
    TerminiDhurimit ndryshoStatusinETerminit(Long terminiId, String statusi);
}
