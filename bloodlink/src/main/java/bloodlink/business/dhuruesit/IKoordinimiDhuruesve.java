package bloodlink.business.dhuruesit;

public interface IKoordinimiDhuruesve {
    KoordinimiDhuruesve koordinoDhuruesin(Long dhuruesiId, Long kerkesaId);
    KoordinimiDhuruesve perditesoPergjigjen(Long koordinimiId, boolean konfirmuar);
    TerminiDhurimit caktoTerminin(TerminiDhurimit termini);
    TerminiDhurimit ndryshoStatusinETerminit(Long terminiId, String statusi);
}
